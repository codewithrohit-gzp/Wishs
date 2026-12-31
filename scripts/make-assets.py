"""Creates the placeholder pictures and the original background melody."""
import math, os, random, struct, subprocess, wave
random.seed(7)
pals = [('#3b1452','#ff7aa8'),('#1b1145','#f4cf85'),('#4a0f33','#ff9e7a'),('#0f2142','#b98cff'),('#3a0d2e','#ffd1dc'),('#1d0b3a','#ff5c8a')]
H = 'M0 30C-90-25-40-85 0-35C40-85 90-25 0 30Z'
for i,(a,b) in enumerate(pals,1):
    stars = ''.join(f'<circle cx="{random.randint(0,600)}" cy="{random.randint(0,500)}" r="{random.choice([1,2,3])}" fill="#fff" opacity=".6"/>' for _ in range(40))
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" width="600" height="750"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs>'
           f'<rect width="600" height="750" fill="url(#g)"/>{stars}<circle cx="{140+i*50}" cy="200" r="70" fill="#fff4e0" opacity=".85"/>'
           f'<path d="M0 560Q150 {440+i*15} 320 560T600 530V750H0Z" fill="#12071f" opacity=".75"/><path transform="translate(300 390) scale(1.5)" d="{H}" fill="#fff" opacity=".85"/></svg>')
    open(f'public/images/memory-{i}.svg','w').write(svg)

rate, beat = 22050, 0.75
chords = [[48,55,64,67,72,76],[45,52,60,64,69,72],[41,48,57,60,65,69],[43,50,59,62,67,74]]*2
total = int(rate*beat*4*len(chords))
buf = [0.0]*total
def note(midi, start, dur, vol):
    f = 440*2**((midi-69)/12); s = int(start*rate)
    for n in range(int(dur*rate)):
        t = n/rate
        env = min(1,t/0.01)*math.exp(-2.2*t)*min(1,(dur-t)/0.1)
        v = math.sin(2*math.pi*f*t)+0.35*math.sin(4*math.pi*f*t)+0.12*math.sin(6*math.pi*f*t)
        buf[(s+n)%total] += vol*env*v   # wraps so the loop is seamless
for c,ch in enumerate(chords):
    t0 = c*beat*4
    note(ch[0], t0, 3.5, 0.5)
    for k,idx in enumerate([1,2,3,4,5,4,3,2]):
        note(ch[idx], t0+k*beat/2, 2.0, 0.28)
peak = max(map(abs,buf))
with wave.open('/tmp/m.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b''.join(struct.pack('<h',int(v/peak*22000)) for v in buf))
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/m.wav','-af','aecho=0.8:0.7:120:0.25','-b:a','64k','public/audio/romance.mp3'],check=True)
