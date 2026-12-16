import json,re,sys,collections
from pathlib import Path
html=Path("index.html").read_text(encoding="utf-8")
m=re.search(r'<script\b[^>]*id=["\']iqraQuranData["\'][^>]*>(.*?)</script>',html,re.S|re.I)
if not m: sys.exit("ERROR: Quran data not found")
d=json.loads(m[1]); surahs=d["surahs"]; issues=[]
counts=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6]
def flag(s,a,kind,detail): issues.append(dict(surah=s,ayah=a,kind=kind,detail=detail))
if [s["number"] for s in surahs]!=list(range(1,115)): flag(0,0,"structure","Surah sequence")
strip=bool(re.search(r'replace\s*\(\s*/\[\\uF500-\\uF8FF\]/g',html))
for s in surahs:
 n=s["number"]; aa=s["ayahs"]
 if not 1<=n<=114 or [a["ayah"] for a in aa]!=list(range(1,counts[n-1]+1)): flag(n,0,"structure","Ayah count or sequence")
 for a in aa:
  t=a["text"]; k=a["ayah"]
  if not t.strip() or "\ufffd" in t or "?" in t: flag(n,k,"text","Empty or suspicious character")
  for match in re.finditer(r'[\uf500-\uf8ff]',t):
   c=match.group(); tail=t[match.end():]
   if strip and (c in "\uf65d\uf66d" or re.search(r'[\u0621-\u064a\u0671\u06cc]',tail)):
    flag(n,k,"display-loss",f"U+{ord(c):04X}: {t[max(0,match.start()-16):match.end()+16]}")
report={"scope":"Structural and display-loss screening only; not full Quran certification","surahs":len(surahs),"ayahs":sum(len(s["ayahs"]) for s in surahs),"issues":issues}
Path("quran-verification-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print(f'Surahs: {report["surahs"]}; ayahs: {report["ayahs"]}; review flags: {len(issues)}')
for x in issues: print(x)
if issues: sys.exit(1)
