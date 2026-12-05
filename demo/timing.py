import re, math, sys

WPS, PAD, MIN = 2.6, 1.5, {'charts': 10}
path = sys.argv[1] if len(sys.argv) > 1 else 'script.md'
text = open(path).read()
head, *blocks = re.split(r'^(?=## )', text, flags=re.M)
t, out = 0, [head]
for b in blocks:
    b = re.sub(r'^(hold|at): .*\n', '', b, flags=re.M)
    ref = re.match(r'## \d+ \w+ \((?:slide|clip) (\w+)\)', b).group(1)
    words = len(re.search(r'^say: (.+)$', b, re.M).group(1).split())
    hold = max(math.ceil(words / WPS + PAD), MIN.get(ref, 0))
    first, rest = b.split('\n', 1)
    out.append(f'{first}\nat: {t // 60}:{t % 60:02d}\nhold: {hold}\n{rest}')
    t += hold
out[-1] = out[-1].rstrip('\n') + '\n'
open(path, 'w').write(''.join(out))
print(f'total {t // 60}:{t % 60:02d}')
