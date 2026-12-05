import re, sys, subprocess, os, textwrap

out = sys.argv[1] if len(sys.argv) > 1 else 'demo.mp4'
FONT = os.path.abspath('fonts/Tahoma.ttf')
blocks = re.split(r'^## ', open('script.md').read(), flags=re.M)[1:]
SEG, EXTRA, FADE = os.environ.get('SEG', 'seg'), float(os.environ.get('EXTRA', 0)), not os.environ.get('NOFADE')
os.makedirs(SEG, exist_ok=True)
segs = []
for i, b in enumerate(blocks):
    n, name, kind, ref = re.match(r'(\d+) (\w+) \((slide|clip) (\w+)\)', b).groups()
    n, d = int(n), float(re.search(r'^hold: ([\d.]+)', b, re.M).group(1)) + EXTRA
    cap = re.search(r'^caption: (.+)$', b, re.M)
    fx = ''
    if cap:
        f = f'seg/cap_{n:02d}.txt'
        open(f, 'w').write('\n'.join(textwrap.wrap(cap.group(1), 82)))
        common = f"fontfile='{FONT}':textfile='{os.path.abspath(f)}':fontsize=32:line_spacing=10:fontcolor=black:x=96:y=h-th-96:box=1"
        fx += f",drawtext={common}:boxcolor=black:boxborderw=22,drawtext={common}:boxcolor=0xffffe1:boxborderw=20"
    if FADE and i == 0: fx += ',fade=t=in:d=0.6'
    if FADE and i == len(blocks) - 1: fx += f',fade=t=out:st={d - 1.2}:d=1.2'
    if kind == 'slide':
        vin = ['-loop', '1', '-framerate', '30', '-i', f'slides/{int(ref):02d}.png']
        vf = f'scale=1920:1080,format=yuv420p,trim=duration={d}{fx}'
    else:
        open(f'seg/{ref}.txt', 'w').write(open(f'clips/{ref}.txt').read().replace("'/work/", f"'{os.getcwd()}/"))
        vin = ['-f', 'concat', '-safe', '0', '-i', f'seg/{ref}.txt']
        vf = f'fps=30,scale=1920:1080,format=yuv420p,tpad=stop_mode=clone:stop_duration=20,trim=duration={d},setpts=PTS-STARTPTS{fx}'
    f = f'{SEG}/{n:02d}.mp4'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *vin, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
                    '-vf', vf, '-t', str(d), '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                    '-c:a', 'aac', '-b:a', '96k', '-shortest', f], check=True)
    segs.append(f)
    print(n, name, d, flush=True)
open(f'{SEG}/list.txt', 'w').write(''.join(f"file '{os.path.abspath(s)}'\n" for s in segs))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{SEG}/list.txt', '-c', 'copy', '-movflags', '+faststart', out], check=True)
