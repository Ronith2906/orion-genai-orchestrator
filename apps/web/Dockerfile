FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml* package-lock.json* yarn.lock* ./
RUN corepack enable && corepack prepare pnpm@9.7.1 --activate && pnpm install
COPY . .
EXPOSE 3000
CMD ["pnpm", "dev"]



