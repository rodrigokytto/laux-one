FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

# Copiar definicao de pacotes e instalar apenas dependencias de producao
COPY package.json package-lock.json* ./
RUN npm install --omit=dev --no-audit --no-fund

# Copiar aplicacao e arquivos estaticos
COPY . .

EXPOSE 8080

CMD ["node", "server.js"]
