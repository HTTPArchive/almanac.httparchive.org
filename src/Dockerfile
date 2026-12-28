FROM node:26-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . ./
RUN npm run astro:build

EXPOSE 8080

CMD ["node", "server/index.mjs"]
