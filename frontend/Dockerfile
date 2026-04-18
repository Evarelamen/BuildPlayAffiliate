# Frontend Dockerfile - Vite dev server for local development
FROM node:20-alpine

WORKDIR /app

# Install dependencies first for better layer caching
COPY package.json package-lock.json* ./
RUN npm install

# Copy source
COPY . .

EXPOSE 3000

# Use npm run dev which binds to 0.0.0.0:3000 (see vite.config.ts)
CMD ["npm", "run", "dev"]
