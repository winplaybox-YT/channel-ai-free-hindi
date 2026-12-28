# channel-ai-free-hindi

Public channel configuration for [AI Free Hindi](https://www.youtube.com/@AIFreeHindi). It uses the private kinetic-explainer style. The default start is `2099-01-01`, with one slot per day at **13:00 IST**. Posts without a verified tool are skipped; the pinned content supplies posts 1–28. All rendering is dry and nothing is uploaded.

## Local checks

```sh
npm ci
VIDEO_CORE_DIR=../video-core-yt STYLE_KINETIC_EXPLAINER_DIR=../style-kinetic-explainer npm run private
npm run check
python3 -m venv output/venv
output/venv/bin/python -m pip install edge-tts==7.4.2
PYTHON="$PWD/output/venv/bin/python" ./scripts/golden.sh
```

The golden check uses Edge `hi-IN-SwaraNeural` at `+5%` and runs against a separate writable copy of the pinned Remotion commit, leaving the original checkout unchanged. It uses the same Edge WAV inputs for both renders to isolate render parity from TTS variability. Each render is finalized independently to −14 LUFS. It writes MP4s, per-frame SSIM logs and `results.json` under `output/golden/`. Default posts **1, 2, 10, 20, 28** are fixtures, not past or upcoming scheduled uploads.

`versions.json` pins the private packages and the legacy reference. The style pin is the pre-merge port commit and must be updated to its merged commit before this channel is merged. Scheduled private checks require `WINPLAYBOX_PRIVATE_TOKEN`; the dry ledger check can use `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. No publishing credentials are needed for these workflows.