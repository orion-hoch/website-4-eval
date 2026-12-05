FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html how-it-works.html bench.css bench.js /srv/
COPY assets/man-pixel.svg /srv/assets/man-pixel.svg
COPY tenure/index.html /srv/tenure/index.html
COPY tenure/shifts /srv/tenure/shifts
