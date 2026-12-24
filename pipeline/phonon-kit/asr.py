import sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
def load(c):
    a,r=sf.read(f'/home/user/w/v/vo_{c}.wav',dtype='float32');return resample_poly(a,16000,r).astype('float32')
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8')
for c in sys.argv[1:]:
    s,_=m.transcribe(load(c))
    print(c,' '.join(x.text.strip() for x in s))
