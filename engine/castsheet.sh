#!/bin/bash
# preview every presenter in two poses
cd /root/ehc-videos; i=0
for spec in laura,point,both marcus,present,thumb nora,aim,three paul,up,fist,dark maya,two,thumbs laura,pointL,aimR; do
  /opt/shots-venv/bin/python engine/render.py _cast --page "index.html#$spec" --still 1.0 --out out/_c_${i}a.jpg >/dev/null
  /opt/shots-venv/bin/python engine/render.py _cast --page "index.html#$spec" --still 2.6 --out out/_c_${i}b.jpg >/dev/null
  i=$((i+1))
done
python3 - <<'PY'
from PIL import Image
import glob
fs=sorted(glob.glob('/root/ehc-videos/out/_c_*.jpg'))
W,H=540,420; cols=4; rows=(len(fs)+cols-1)//cols
sh=Image.new('RGB',(cols*W,rows*H))
for i,f in enumerate(fs):
    im=Image.open(f).crop((0,1080,1080,1920)).resize((W,H),Image.LANCZOS); sh.paste(im,((i%cols)*W,(i//cols)*H))
sh.save('/root/ehc-videos/out/_cast_sheet.jpg',quality=90); print(sh.size)
PY
rm -f out/_c_*.jpg
