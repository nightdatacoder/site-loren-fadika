#!/usr/bin/env bash
# Commande de build pour les hébergeurs (Render, Railway…)
set -o errexit
pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate --noinput
python manage.py seed_site
