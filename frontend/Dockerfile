# syntax=docker/dockerfile:1.6

# Development Dockerfile for the BuildPlay frontend (Vite + React + TS).
# The dev server listens on 0.0.0.0:3000 so docker-compose can expose it.
FROM node:20-alpine

WORKDIR /app

# Install deps first for better layer caching
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Copy the rest of the source
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
