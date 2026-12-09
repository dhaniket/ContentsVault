FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
COPY cloud/package.json ./cloud/package.json
RUN npm install --prefix cloud --omit=dev --no-audit --no-fund
COPY src ./src
COPY public ./public
COPY examples ./examples
ENV NODE_ENV=production VAULT_MODE=cloud HOST=0.0.0.0 PORT=8080
EXPOSE 8080
USER node
CMD ["node","src/server.ts"]
