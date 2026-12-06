FROM oven/bun:1 AS install

WORKDIR /app
COPY package.json ./
RUN bun install

FROM install AS run

WORKDIR /app
COPY . .
COPY --from=install /app/node_modules .

LABEL org.opencontainers.image.source=https://github.com/Villa-Sepeti/bebop

EXPOSE 3000

ENTRYPOINT ["bun"]
