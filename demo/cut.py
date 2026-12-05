import re, sys, subprocess, os

voice, out = sys.argv[1], sys.argv[2]
LEAD, TAIL, HOLD = 0.2, 0.5, {'charts': 10.0}
scenes = re.findall(r'^## (\d+) (\w+) \((slide|clip) (\w+)\)', open('script.md').read(), re.M)
os.makedirs('seg', exist_ok=True)
trim = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
secs = {}
for n, *_ in scenes:
    w = f'seg/{voice}_{int(n):02d}.wav'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{voice}/{int(n):02d}.wav', '-af', trim, w], check=True)
    secs[int(n)] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', w], capture_output=True, text=True).stdout)
segs = []
for i, (n, name, kind, ref) in enumerate(scenes):
    n = int(n)
    d = round(max(secs[n] + LEAD + TAIL, HOLD.get(ref, 0)), 3)
    fades = ''
    if i == 0: fades += ',fade=t=in:d=0.6'
    if i == len(scenes) - 1: fades += f',fade=t=out:st={d - 1.2}:d=1.2'
    if kind == 'slide':
        vin = ['-loop', '1', '-framerate', '30', '-i', f'slides/{int(ref):02d}.png']
        vf = f'[0:v]scale=1920:1080,format=yuv420p,trim=duration={d}{fades}[v]'
    else:
        open(f'seg/{ref}.txt', 'w').write(open(f'clips/{ref}.txt').read().replace("'/work/", f"'{os.getcwd()}/"))
        vin = ['-f', 'concat', '-safe', '0', '-i', f'seg/{ref}.txt']
        vf = f'[0:v]fps=30,scale=1920:1080,format=yuv420p,tpad=stop_mode=clone:stop_duration=20,trim=duration={d},setpts=PTS-STARTPTS{fades}[v]'
    af = f'[1:a]adelay={int(LEAD * 1000)}:all=1,apad,atrim=duration={d},aresample=48000[a]'
    f = f'seg/{voice}_{n:02d}.mp4'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *vin, '-i', f'seg/{voice}_{n:02d}.wav', '-filter_complex', f'{vf};{af}',
                    '-map', '[v]', '-map', '[a]', '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                    '-c:a', 'aac', '-b:a', '160k', '-ac', '2', f], check=True)
    segs.append(f)
    print(n, name, d, flush=True)
open('seg/list.txt', 'w').write(''.join(f"file '{os.path.abspath(s)}'\n" for s in segs))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'seg/list.txt', '-c', 'copy', '-movflags', '+faststart', out], check=True)
