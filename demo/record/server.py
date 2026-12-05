"""Voice-over recorder: one take per scene, then a build that lays the takes onto the video."""
import json, os, re, subprocess, sys, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

HERE = os.path.dirname(os.path.abspath(__file__))
DEMO = os.path.dirname(HERE)
SEG, TAKES, OUT = f'{HERE}/seg', f'{HERE}/takes', f'{DEMO}/demo_voiced.mp4'
LEAD, TAIL, HEADROOM = 0.3, 0.6, 10.0
os.makedirs(TAKES, exist_ok=True)
lock = threading.Lock()


def run(*a):
    return subprocess.run(a, capture_output=True, text=True, check=True).stdout


def dur(f):
    return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f))


def scenes():
    out = []
    for b in re.split(r'^## ', open(f'{DEMO}/script.md').read(), flags=re.M)[1:]:
        n, name, kind, ref = re.match(r'(\d+) (\w+) \((slide|clip) (\w+)\)', b).groups()
        n = int(n)
        take = f'{TAKES}/{n:02d}.len'
        out.append({'n': n, 'name': name, 'kind': kind, 'ref': ref,
                    'hold': float(re.search(r'^hold: ([\d.]+)', b, re.M).group(1)),
                    'say': re.search(r'^say: (.+)$', b, re.M).group(1).strip(),
                    'take': float(open(take).read()) if os.path.exists(take) else None})
    return out


def save_take(n, raw):
    src = f'{TAKES}/{n:02d}.raw'
    open(src, 'wb').write(raw)
    trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
    run('ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-af',
        f'highpass=f=80,{trim},areverse,{trim},areverse,loudnorm=I=-16:TP=-1.5:LRA=11',
        '-ar', '48000', '-ac', '1', f'{TAKES}/{n:02d}.wav')
    d = round(dur(f'{TAKES}/{n:02d}.wav'), 2)
    open(f'{TAKES}/{n:02d}.len', 'w').write(str(d))
    return d


def build():
    sc, parts, notes, t = scenes(), [], [], 0.0
    work = f'{HERE}/build'
    os.makedirs(work, exist_ok=True)
    for i, s in enumerate(sc):
        n, seg = s['n'], f'{SEG}/{s["n"]:02d}.mp4'
        d = s['hold'] if s['take'] is None else max(s['hold'], LEAD + s['take'] + TAIL)
        if d > s['hold'] + HEADROOM:
            notes.append(f'scene {n}: take is {s["take"]} s, cut to {s["hold"] + HEADROOM - LEAD - TAIL:.1f} s')
            d = s['hold'] + HEADROOM
        fx = ''
        if i == 0: fx += ',fade=t=in:d=0.6'
        if i == len(sc) - 1: fx += f',fade=t=out:st={d - 1.2:.2f}:d=1.2'
        if s['take'] is None:
            ain = ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono']
        else:
            ain = ['-i', f'{TAKES}/{n:02d}.wav']
        afx = ',afade=t=out:st={:.2f}:d=1.2'.format(d - 1.2) if i == len(sc) - 1 else ''
        f = f'{work}/{n:02d}.mp4'
        run('ffmpeg', '-loglevel', 'error', '-y', '-i', seg, *ain, '-filter_complex',
            f'[0:v]trim=duration={d:.3f},setpts=PTS-STARTPTS{fx}[v];'
            f'[1:a]adelay={int(LEAD * 1000)}:all=1,apad,atrim=duration={d:.3f}{afx},aformat=sample_rates=48000:channel_layouts=stereo[a]',
            '-map', '[v]', '-map', '[a]', '-r', '30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
            '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', f)
        parts.append(f)
        t += d
    open(f'{work}/list.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
    run('ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{work}/list.txt', '-c', 'copy',
        '-movflags', '+faststart', OUT)
    return {'file': '/out/demo_voiced.mp4', 'seconds': round(dur(OUT), 1), 'notes': notes,
            'missing': [s['n'] for s in sc if s['take'] is None]}


class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=HERE, **k)

    def log_message(self, *a):
        pass

    def send_json(self, obj, code=200):
        b = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def send_file(self, path, ctype):
        if not os.path.exists(path):
            return self.send_error(404)
        size, start, end = os.path.getsize(path), 0, None
        rng = re.match(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))
        if rng and (rng.group(1) or rng.group(2)):
            start = int(rng.group(1) or 0)
            end = int(rng.group(2)) if rng.group(2) else size - 1
            self.send_response(206)
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        else:
            end = size - 1
            self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(end - start + 1))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        with open(path, 'rb') as fh:
            fh.seek(start)
            left = end - start + 1
            while left > 0:
                chunk = fh.read(min(1 << 16, left))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except (BrokenPipeError, ConnectionResetError):
                    return
                left -= len(chunk)

    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/scenes':
            return self.send_json(scenes())
        m = re.match(r'/take/(\d+)$', p)
        if m:
            return self.send_file(f'{TAKES}/{int(m.group(1)):02d}.wav', 'audio/wav')
        if p == '/out/demo_voiced.mp4':
            return self.send_file(OUT, 'video/mp4')
        if p.startswith('/seg/'):
            return self.send_file(f'{SEG}/{os.path.basename(p)}', 'video/mp4')
        return super().do_GET()

    def do_POST(self):
        p = self.path.split('?')[0]
        m = re.match(r'/take/(\d+)$', p)
        try:
            if m:
                raw = self.rfile.read(int(self.headers['Content-Length']))
                with lock:
                    return self.send_json({'take': save_take(int(m.group(1)), raw)})
            if p == '/build':
                with lock:
                    return self.send_json(build())
        except subprocess.CalledProcessError as e:
            return self.send_json({'error': e.stderr.strip()[-600:]}, 500)
        self.send_error(404)

    def do_DELETE(self):
        m = re.match(r'/take/(\d+)$', self.path)
        if not m:
            return self.send_error(404)
        for ext in ('wav', 'raw', 'len'):
            f = f'{TAKES}/{int(m.group(1)):02d}.{ext}'
            if os.path.exists(f):
                os.remove(f)
        self.send_json({'ok': True})


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8795
    print(f'recorder on http://localhost:{port}', flush=True)
    ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
