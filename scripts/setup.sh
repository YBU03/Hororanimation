#!/usr/bin/env bash
# Pasang Remotion (repo ini) dan OpenMontage (di ./OpenMontage, tidak ikut di-commit).
set -euo pipefail
cd "$(dirname "$0")/.."
OM_COMMIT=cdf36a075870201b164c1d865c00dbf7243c9ac0

npm ci

if [ ! -d OpenMontage/.git ]; then
  git init -q OpenMontage
  git -C OpenMontage remote add origin https://github.com/OpenMontageInc/OpenMontage.git
fi
if [ "$(git -C OpenMontage rev-parse -q --verify HEAD || true)" != "$OM_COMMIT" ]; then
  git -C OpenMontage fetch -q --depth 1 origin "$OM_COMMIT"
  git -C OpenMontage checkout -q "$OM_COMMIT"
fi
# Supaya OpenMontage juga memakai browser yang sudah terpasang di sesi cloud.
cp remotion.config.ts OpenMontage/remotion-composer/
make -C OpenMontage setup
