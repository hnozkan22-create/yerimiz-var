#!/bin/bash
# Android uygulamasını derler. Kullanım: android/derle.sh <imza anahtarı> <çıktı.apk>
# Anahtarın parolası YV_PAROLA değişkeninden okunur. Anahtar depoya konmaz.
# Gerekenler (Ubuntu): aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 ve Java
set -euo pipefail
anahtar=$(realpath "$1"); cikti=$(realpath -m "$2"); cd "$(dirname "$0")/.."
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
jar=/usr/lib/android-sdk/platforms/android-23/android.jar
surum=$(grep -oP "surum: '\K[0-9.]+" index.html); IFS=. read -r a b c <<< "$surum"
python3 araclar/yap.py "$T/tek"; mkdir -p "$T/assets" "$T/sinif"; cp "$T/tek/oyun.html" "$T/assets/"
javac -nowarn -source 8 -target 8 -bootclasspath "$jar" -d "$T/sinif" android/src/com/yerimizvar/oyun/*.java
dalvik-exchange --dex --output="$T/classes.dex" "$T/sinif"
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$T/assets" -I "$jar" \
  --min-sdk-version 23 --target-sdk-version 34 --version-code $((a * 10000 + b * 100 + c)) --version-name "$surum" -F "$T/ham.apk"
(cd "$T" && aapt add ham.apk classes.dex >/dev/null)
zipalign -f 4 "$T/ham.apk" "$T/hizali.apk"; mkdir -p "$(dirname "$cikti")"
apksigner sign --ks "$anahtar" --ks-pass env:YV_PAROLA --out "$cikti" "$T/hizali.apk"; rm -f "$cikti.idsig"
apksigner verify --print-certs "$cikti" | head -2
