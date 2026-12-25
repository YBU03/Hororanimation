# Hororanimation

Animasi horor dengan [Remotion](https://www.remotion.dev/) dan [OpenMontage](https://github.com/OpenMontageInc/OpenMontage).

Butuh Node.js 22.23.4+, Python 3.10+, FFmpeg, dan `make`.

```bash
npm run setup      # pasang Remotion + OpenMontage (di ./OpenMontage)
npm run dev        # buka Remotion Studio
npm run render     # render ke out/pasar-surup.mp4
```

Folder `OpenMontage/` tidak ikut di-commit; `scripts/setup.sh` mengunduh versi yang sudah dikunci.
API key opsional diisi di `OpenMontage/.env`.
