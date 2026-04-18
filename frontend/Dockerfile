# syntax=docker/dockerfile:1

FROM node:20-alpine

WORKDIR /app

# Install dependencies first for better layer caching.
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Copy source after dependencies so code changes don't invalidate the install layer.
COPY . .

ENV HOST=0.0.0.0
ENV PORT=3000
# CRA dev server inside Docker needs polling for file changes.
ENV CHOKIDAR_USEPOLLING=true
ENV WDS_SOCKET_HOST=0.0.0.0

EXPOSE 3000

CMD ["npm", "start"]
