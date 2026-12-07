# Quasar VPS CPU has no SSE4.2 — Bun cannot run there.
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY . .
# Skip native imagemin binaries — they hang or fail in containers (see vite.config.js)
ENV SKIP_IMAGEMIN=1
RUN npx svelte-kit sync && npx vite build

FROM node:20-alpine AS runtime
WORKDIR /app

COPY --from=builder /app/build ./build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "build"]
