#!/bin/bash
# Usage : ./build.sh 1.1 2   (versionName versionCode)
set -e
cd /home/claude/alif
VN=$1; VC=$2
sed -i "s/versionCode [0-9]*/versionCode $VC/; s/versionName '[^']*'/versionName '$VN'/" android/app/build.gradle
sed -i "s/Alif — version [0-9.]*/Alif — version $VN/" web/app.js
rm -rf android/app/src/main/assets/web pc/web && mkdir -p android/app/src/main/assets && cp -r web android/app/src/main/assets/web && cp -r web pc/web
cd android && ANDROID_HOME=/home/claude/sdk /opt/gradle/bin/gradle assembleRelease --no-daemon -q 2>&1 | grep -E "error|FAIL" || true
cd /home/claude && mkdir -p out && rm -f out/*
cp alif/android/app/build/outputs/apk/release/app-release.apk "out/Alif-$VN.apk"
S=/tmp/claude-0/s/845500932992/scratchpad/zip; rm -rf $S && mkdir -p $S/Alif-Windows && cp -r alif/pc/. $S/Alif-Windows/ && rm -rf $S/Alif-Windows/.venv && (cd $S && zip -qr /home/claude/out/Alif-Windows.zip Alif-Windows)
zip -qr out/Alif-code-source.zip alif -x "alif/android/app/build/*" "alif/android/.gradle/*" "alif/android/local.properties" "alif/pc/web/*" "alif/android/app/src/main/assets/*" "alif/android/build/*"
ls -la out
