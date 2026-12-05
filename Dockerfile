FROM oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts

COPY . .
RUN bun install --frozen-lockfile
# Skip imagemin and postbuild (perf) inside the image
ENV SKIP_IMAGEMIN=1
RUN bun x svelte-kit sync && bun x vite build

FROM node:20-alpine AS runtime
WORKDIR /app

COPY --from=builder /app/build ./build
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "build"]
