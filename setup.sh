#!/bin/bash
# Downloads what is not stored in the repo: animation library, fonts, voice model.
set -e; cd "$(dirname "$0")"; mkdir -p vendor/fonts models
for f in gsap.min.js MotionPathPlugin.min.js DrawSVGPlugin.min.js MorphSVGPlugin.min.js CustomEase.min.js; do curl -sL -o vendor/$f https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/$f; done
curl -sL -o vendor/fonts/Fraunces.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf"
curl -sL -o vendor/fonts/Fraunces-Italic.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/Fraunces-Italic%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf"
curl -sL -o vendor/fonts/HankenGrotesk.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/hankengrotesk/HankenGrotesk%5Bwght%5D.ttf"
curl -sL -o models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -sL -o models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
python3 -m venv .venv && ./.venv/bin/pip -q install kokoro-onnx soundfile faster-whisper numpy playwright pillow && ./.venv/bin/playwright install chromium
