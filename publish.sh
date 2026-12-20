#!/bin/bash
# Publie une mise à jour d'Alif sur GitHub (les applis la récupèrent toutes seules).
# Usage : ./publish.sh <version> <code Android> <n° contenu> <n° PC> "notes"
#   - nouvelles leçons / design seulement : augmenter <n° contenu>, garder le même <code Android>
#   - changement de l'appli Android : augmenter aussi <code Android>
#   - changement du programme PC : augmenter <n° PC>
set -e
cd "$(dirname "$0")"
VN=$1; VC=$2; WV=$3; PV=$4; NOTES=$5
REPO=Bramss5994/alif
echo "{\"web\": $WV, \"app\": \"$VN\"}" > web/build.json
sed -i "s/^PC_VERSION = [0-9]*/PC_VERSION = $PV/" pc/alif.py
./build.sh "$VN" "$VC" > /dev/null
R=release; rm -rf $R; mkdir $R
(cd web && zip -qr ../$R/web.zip . -x "*.DS_Store")
(cd pc && zip -qr ../$R/pc.zip alif.py requirements.txt LISEZ-MOI.txt Lancer_Alif.bat Creer_Alif_exe.bat alif.ico)
cp "/home/claude/out/Alif-$VN.apk" $R/Alif.apk
cp /home/claude/out/Alif-Windows.zip $R/Alif-Windows.zip
python3 - "$VN" "$VC" "$WV" "$PV" "$NOTES" "$REPO" <<'PY'
import hashlib, json, sys
vn, vc, wv, pv, notes, repo = sys.argv[1:7]
base = f"https://github.com/{repo}/releases/download/v{vn}/"
sha = lambda f: hashlib.sha256(open("release/" + f, "rb").read()).hexdigest()
doc = {"name": vn, "notes": notes,
       "web": {"version": int(wv), "minCode": 5, "minPc": 2, "url": base + "web.zip", "sha256": sha("web.zip")},
       "android": {"code": int(vc), "version": vn, "url": base + "Alif.apk", "sha256": sha("Alif.apk")},
       "pc": {"version": int(pv), "url": base + "pc.zip", "sha256": sha("pc.zip")}}
json.dump(doc, open("release/version.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(doc, ensure_ascii=False, indent=1))
PY
if [ -z "$DRY" ]; then
  gh release create "v$VN" release/* --repo "$REPO" --title "Alif $VN" --notes "$NOTES" --latest
fi
