FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY web ./web
COPY src/domain.ts ./src/domain.ts
COPY scripts/build.mjs ./scripts/build.mjs
COPY public ./public
RUN npm run build
FROM node:24-bookworm-slim
WORKDIR /app
COPY cloud/package.json ./cloud/package.json
RUN npm install --prefix cloud --omit=dev --no-audit --no-fund
COPY --chown=node:node src ./src
COPY --chown=node:node examples ./examples
COPY --from=build --chown=node:node /app/public ./public
ENV NODE_ENV=production VAULT_MODE=cloud HOST=0.0.0.0 PORT=8080
EXPOSE 8080
RUN mkdir -p /app/data && chown -R node:node /app/data
ENV VAULT_DATA=/app/data
USER node
CMD ["node","src/server.ts"]
