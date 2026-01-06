# Nginx + Backend TypeScript (Docker)

Projeto de exemplo mostrando um backend em **Node.js/TypeScript** rodando atrás de um **Nginx** configurado como proxy reverso, usando **Docker Compose**. Pensado para estudos de Nginx, segurança e proxy em ambiente local (localhost).

---

## 🇧🇷 Visão geral

- **Backend (`api/`)**
  - Aplicação Express escrita em TypeScript.
  - Build feito em um `Dockerfile` multi-stage.
  - Expõe:
    - `GET /` → responde direto na porta 3000 (sem Nginx).
    - `GET /api` → pensado para ser acessado via Nginx (`localhost/api`).

- **Nginx (`nginx/`)**
  - Container baseado em `nginx:alpine`.
  - Arquivo de configuração principal: `nginx/default.conf`.
  - Servindo:
    - `index.html` estático em `nginx/html/index.html` (via `http://localhost/`).
    - Proxy reverso para o backend em `http://localhost/api`.

- **Docker Compose (`docker-compose.yaml`)**
  - Sobe dois serviços:
    - `backend` → build da pasta `api`.
    - `nginx` → usa a imagem oficial do Nginx e faz proxy para o `backend`.

> Observação: há uma pasta `certbot/` para experimentos futuros com HTTPS, mas no ambiente atual (apenas localhost) o Certbot/Let’s Encrypt não é usado.

---

## 🇧🇷 Como executar

### Pré-requisitos

- Docker
- Docker Compose (ou `docker compose` integrado ao Docker)

### Passos

1. Clonar o repositório:
   ```bash
   git clone <url-do-seu-repo>
   cd <pasta-do-repo>
   ```

2. Subir os containers (build + run):
   ```bash
   docker compose up --build
   ```

3. Acessar no navegador:
   - Página estática + teste da API via Nginx:
     - `http://localhost/`
   - API passando pelo Nginx (proxy reverso):
     - `http://localhost/api`
   - API diretamente no backend (porta do container, se exposta/local):
     - `GET /` na porta 3000 dentro da rede Docker.

4. Parar os containers:
   ```bash
   docker compose down
   ```

---

## 🇧🇷 Estrutura de pastas

- `api/`
  - `Dockerfile` → build multi-stage do backend TypeScript.
  - `src/index.ts` → ponto de entrada da API Express.
- `nginx/`
  - `default.conf` → configuração do servidor Nginx para localhost.
  - `html/index.html` → página estática servida em `/`.
- `certbot/`
  - Estrutura reservada para certificados e desafios ACME (não usada em localhost).
- `docker-compose.yaml`
  - Orquestra os serviços `backend` e `nginx`.

---

## 🇧🇷 Fluxo de requisições

- `http://localhost/`
  - Nginx serve `nginx/html/index.html`.
  - O JavaScript da página faz um `fetch("/api")`.

- `http://localhost/api`
  - Nginx recebe a requisição e faz `proxy_pass` para `backend:3000/api`.
  - O backend responde com JSON informando mensagem e IP do cliente.

Isso permite testar, de forma simples, como o Nginx atua como proxy reverso para uma API em Node/TypeScript.

---

## 🇧🇷 Próximos passos sugeridos

- Adicionar mais rotas na API (`api/src/index.ts`) para treinar regras de proxy.
- Experimentar cabeçalhos de segurança adicionais no `nginx/default.conf`.
- Em um ambiente com domínio real e IP público, adaptar o projeto para usar Certbot/HTTPS.

---

## 🇺🇸 Overview

This is a demo project showing a **Node.js/TypeScript** backend running behind **Nginx** configured as a reverse proxy, using **Docker Compose**. It is meant for learning Nginx, security and reverse proxy concepts in a local environment (localhost).

---

## 🇺🇸 Components

- **Backend (`api/`)**
  - Express application written in TypeScript.
  - Built via a multi-stage `Dockerfile`.
  - Exposes:
    - `GET /` → direct access on port 3000 (without Nginx).
    - `GET /api` → designed to be accessed through Nginx (`localhost/api`).

- **Nginx (`nginx/`)**
  - Container based on `nginx:alpine`.
  - Main config file: `nginx/default.conf`.
  - Serves:
    - Static `index.html` from `nginx/html/index.html` (at `http://localhost/`).
    - Reverse proxy to the backend at `http://localhost/api`.

- **Docker Compose (`docker-compose.yaml`)**
  - Brings up two services:
    - `backend` → builds the `api` folder.
    - `nginx` → official Nginx image proxying to `backend`.

> Note: there is a `certbot/` folder for future HTTPS experiments, but in this local-only setup (localhost) Certbot/Let’s Encrypt is not used.

---

## 🇺🇸 How to run

### Requirements

- Docker
- Docker Compose (or `docker compose` CLI integrated into Docker)

### Steps

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <repo-folder>
   ```

2. Build and start the containers:
   ```bash
   docker compose up --build
   ```

3. Open in your browser:
   - Static page + API test via Nginx:
     - `http://localhost/`
   - API through Nginx (reverse proxy):
     - `http://localhost/api`
   - API directly on the backend (port 3000 inside Docker network):
     - `GET /` on port 3000 (from another container or via port mapping if added).

4. Stop the containers:
   ```bash
   docker compose down
   ```

---

## 🇺🇸 Folder structure

- `api/`
  - `Dockerfile` → TypeScript backend multi-stage build.
  - `src/index.ts` → Express API entry point.
- `nginx/`
  - `default.conf` → Nginx configuration for localhost.
  - `html/index.html` → static page served at `/`.
- `certbot/`
  - Placeholder structure for certificates and ACME challenges (not used on localhost).
- `docker-compose.yaml`
  - Orchestrates `backend` and `nginx` services.

---

## 🇺🇸 Request flow

- `http://localhost/`
  - Nginx serves `nginx/html/index.html`.
  - The page JavaScript calls `fetch("/api")`.

- `http://localhost/api`
  - Nginx receives the request and does a `proxy_pass` to `backend:3000/api`.
  - The backend responds with JSON containing a message and client IP.

This provides a simple playground to see how Nginx works as a reverse proxy in front of a Node/TypeScript API.

