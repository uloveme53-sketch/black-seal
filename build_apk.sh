#!/bin/bash
# يحتاج: apt install aapt apksigner zipalign libandroid-23-java dalvik-exchange openjdk-17-jdk
# مفتاح التوقيع android/blackseal.keystore غير مرفوع للمستودع. كلمة سره في المتغير KS_PASS.
set -e; cd "$(dirname "$0")"; python3 build.py
J=/usr/lib/android-sdk/platforms/android-23/android.jar; O=out; rm -rf $O; mkdir -p $O/cls
rm -rf android/assets; mkdir -p android/assets; cp -r dist/index.html dist/img dist/snd android/assets/
aapt package -f -M android/AndroidManifest.xml -S android/res -A android/assets -I $J -F $O/u.apk
javac -nowarn -source 8 -target 8 -bootclasspath $J -classpath $J -d $O/cls android/java/com/abud3eeg/blackseal/*.java 2>&1 | grep -i error || true
dalvik-exchange --dex --min-sdk-version=24 --output=$O/classes.dex $O/cls
(cd $O && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 $O/u.apk $O/a.apk
apksigner sign --ks android/blackseal.keystore --ks-pass env:KS_PASS --ks-key-alias blackseal --out BlackSeal.apk $O/a.apk
