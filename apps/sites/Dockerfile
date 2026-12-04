FROM node:20-alpine

WORKDIR /app

# Copiar manifesto de dependências
COPY package.json ./

# Instalar dependências de produção
RUN npm install --omit=dev

# Copiar código do servidor e arquivos estáticos
COPY server.js ./
COPY public ./public

ENV PORT=8080
ENV NODE_ENV=production

EXPOSE 8080

CMD ["node", "server.js"]
