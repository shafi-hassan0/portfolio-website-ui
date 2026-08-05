FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/dist/frontend/browser /usr/share/caddy/html
COPY Caddyfile /etc/caddy/Caddyfile
