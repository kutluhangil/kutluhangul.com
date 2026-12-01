# Nightly site screenshots for kutluhangul.com. Playwright image pinned to the repo's Playwright version.
FROM mcr.microsoft.com/playwright:v1.65.1-noble
WORKDIR /app
COPY deploy/shots/package.json ./
RUN npm install --omit=dev --no-audit --no-fund && mkdir -p /data && chown pwuser:pwuser /data
COPY client/src/lib/projects.ts client/src/lib/
COPY client/src/data/projects.overrides.ts client/src/data/
COPY script/github.ts script/shots.ts script/
COPY deploy/shots/job.ts deploy/shots/
USER pwuser
ENV NODE_ENV=production HOME=/tmp TZ=Europe/Istanbul
CMD ["node_modules/.bin/tsx", "deploy/shots/job.ts"]
