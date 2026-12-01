# Serves the shots volume read-only. Version pinned, updated by hand.
FROM nginxinc/nginx-unprivileged:1.30.1-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
