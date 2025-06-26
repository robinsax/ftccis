#!/bin/bash
set -e

source .env

set +e
rm -r .deploy
set -e

mkdir .deploy
cp -r assets .deploy
cp -r partials .deploy
cp *.hbs .deploy
cp robots.txt .deploy
cp routes.yaml .deploy

powershell -Command "Compress-Archive -Path ./.deploy/* -Force -DestinationPath ./theme.zip"

echo $ADMIN_KEY
