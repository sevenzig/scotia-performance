FROM oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
# Skip native imagemin binaries — they hang or fail in containers (see vite.config.js)
ENV SKIP_IMAGEMIN=1
RUN bun x svelte-kit sync && bun x vite build

FROM node:20-alpine AS runtime
WORKDIR /app

COPY --from=builder /app/build ./build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "build"]
