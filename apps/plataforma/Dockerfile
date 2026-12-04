FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

# Copiar definicao de pacotes e instalar dependencias de producao
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

# Copiar aplicacao e arquivos estaticos
COPY . .

EXPOSE 8080

CMD ["node", "server.js"]
