# syntax=docker/dockerfile:1

# Development image for the BuildPlay React + TypeScript frontend.
# Uses Vite's dev server on port 3000 so it matches docker-compose.yml.
FROM node:20-alpine

WORKDIR /app

# Install dependencies first for better layer caching.
COPY package.json package-lock.json* ./
RUN npm install

# Copy source. In docker-compose, ./frontend is bind-mounted over /app
# for hot reload, with /app/node_modules preserved as a named volume.
COPY . .

EXPOSE 3000

ENV CHOKIDAR_USEPOLLING=true \
    HOST=0.0.0.0 \
    PORT=3000

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
