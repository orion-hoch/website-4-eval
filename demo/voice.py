import re, sys, json, numpy as np, soundfile as sf
from kokoro import KPipeline

src, out = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else 'am_michael'
pipe = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M', device='cpu')
scenes = re.findall(r'^## (\d+) (\w+).*?\nsay: (.+?)$', open(src).read(), re.M | re.S)
info = []
for n, name, text in scenes:
    parts = [r.audio.numpy() for r in pipe(text.strip(), voice=voice, speed=1.0)]
    a = np.concatenate(parts)
    sf.write(f'{out}/{int(n):02d}.wav', a, 24000)
    info.append({'n': int(n), 'name': name, 'sec': round(len(a) / 24000, 2)})
    print(n, name, info[-1]['sec'], flush=True)
json.dump(info, open(f'{out}/durations.json', 'w'), indent=1)
