# 1. Estágio de construção (Build)
FROM node:20-alpine AS builder

WORKDIR /app

# Copia os arquivos de dependências
COPY package*.json ./

# Instala todas as dependências (incluindo as de desenvolvimento para o TS)
RUN npm install

# Copia o restante dos arquivos do projeto
COPY . .

# Executa o comando de build (tsc) definido no seu package.json
RUN npm run build

# 2. Estágio de execução (Production)
FROM node:20-alpine

WORKDIR /app

# Copia apenas o que é necessário da fase de build
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

# Instala apenas dependências de produção (economiza espaço)
RUN npm install --only=production

# Expõe a porta que o Express está ouvindo
EXPOSE 3000

# Inicia a aplicação
CMD ["node", "dist/index.js"]