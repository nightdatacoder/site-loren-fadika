release: python manage.py migrate --noinput && python manage.py seed_site
web: gunicorn fadika.wsgi:application --bind 0.0.0.0:$PORT
