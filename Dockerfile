FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html how-it-works.html version-1.html 404.html bench.css bench.js chrome.js /srv/
COPY assets/man-pixel.svg assets/og.png /srv/assets/
COPY tenure/index.html /srv/tenure/index.html
COPY tenure/shifts /srv/tenure/shifts
