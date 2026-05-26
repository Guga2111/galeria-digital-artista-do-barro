# PRD - Galeria Digital Artista do Barro

## Visão Geral

Protótipo de galeria digital para exposição e venda de obras de arte artesanais. O sistema permite que artistas cadastrem suas peças, gerem QR Codes físicos para cada obra, e visitantes possam ver detalhes e demonstrar interesse via WhatsApp — tudo otimizado para mobile.

## Problema

Artistas de barro/cerâmica em feiras e exposições não têm uma forma digital simples de apresentar suas obras com detalhes e facilitar o contato direto com compradores interessados.

## Solução

Uma aplicação web leve com:
- **Galeria pública** para navegação das obras
- **Página individual** de cada obra (acessível via QR Code físico)
- **Botão de contato via WhatsApp** para demonstrar interesse
- **Painel admin simplificado** para cadastro de obras com geração automática de QR Code

---

## Stack Tecnológico

| Camada   | Tecnologia                        |
|----------|-----------------------------------|
| Backend  | Python + FastAPI 0.136.3          |
| ORM      | SQLModel                         |
| Banco    | SQLite                            |
| Frontend | React (Vite) + Tailwind CSS       |
| QR Code  | Biblioteca JS (ex: `qrcode.react`)|

---

## Arquitetura

```
galeria-digital-artista-do-barro/
├── backend/
│   ├── main.py              # App FastAPI, rotas e config
│   ├── models.py            # Modelo Artwork (SQLModel)
│   ├── database.py          # Engine e sessão SQLite
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Router principal
│   │   ├── pages/
│   │   │   ├── Gallery.jsx  # Rota /
│   │   │   ├── ArtworkDetail.jsx  # Rota /artwork/:id
│   │   │   └── Admin.jsx    # Rota /admin
│   │   ├── components/      # Componentes reutilizáveis (apenas se necessário)
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── PRD.md
```

---

## Backend (FastAPI + SQLite)

### Modelo de Dados

**Artwork**

| Campo            | Tipo     | Restrições       |
|------------------|----------|------------------|
| `id`             | Integer  | PK, autoincrement|
| `title`          | String   | Obrigatório      |
| `description`    | String   | Opcional         |
| `artist_name`    | String   | Obrigatório      |
| `image_url`      | String   | Obrigatório      |
| `whatsapp_number`| String   | Obrigatório      |

### Endpoints da API

#### `GET /api/artworks`
- **Descrição:** Retorna a lista de todas as obras cadastradas.
- **Response:** `200 OK` — Array de objetos Artwork.

#### `GET /api/artworks/{id}`
- **Descrição:** Retorna os detalhes de uma obra específica.
- **Response:** `200 OK` — Objeto Artwork.
- **Erro:** `404 Not Found` — Obra não encontrada.

#### `POST /api/artworks`
- **Descrição:** Cria uma nova obra.
- **Body:** JSON com `title`, `description`, `artist_name`, `image_url`, `whatsapp_number`.
- **Response:** `201 Created` — Objeto Artwork criado (incluindo `id` gerado).

### Configuração
- CORS habilitado para permitir requisições do frontend (localhost em dev).
- Banco SQLite criado automaticamente ao iniciar a aplicação (`gallery.db`).

---

## Frontend (React + Vite + Tailwind CSS)

### Configuração do Vite
- Proxy configurado em `vite.config.js` para redirecionar `/api/*` para `http://localhost:8000`.

### Rotas

#### `/` — Galeria (Gallery)
- Grid responsivo exibindo todas as obras.
- Cada card mostra: imagem (thumbnail), título e nome do artista.
- Clicar no card navega para `/artwork/{id}`.

#### `/artwork/:id` — Detalhe da Obra (ArtworkDetail)
- **Design mobile-first** (simula acesso via QR Code físico).
- Imagem da obra em destaque (largura total).
- Título, descrição e nome do artista abaixo da imagem.
- Botão verde "Tenho interesse" fixo na parte inferior.
  - Link: `https://wa.me/{whatsapp_number}?text=Olá, tenho interesse na obra {title}`
  - O `whatsapp_number` deve estar no formato internacional sem caracteres especiais (ex: `5511999999999`).

#### `/admin` — Painel Administrativo (Admin)
- **Sem autenticação** (protótipo).
- Formulário com campos: título, descrição, nome do artista, URL da imagem, número do WhatsApp.
- Ao submeter com sucesso (`POST /api/artworks`):
  - Exibe mensagem de confirmação.
  - Renderiza um **QR Code dinâmico** na tela apontando para a URL da obra criada (ex: `{BASE_URL}/artwork/{id}`).
  - O QR Code pode ser salvo/impresso para uso físico na exposição.

---

## Fluxo Principal do Usuário

```
1. Artista acessa /admin
2. Preenche formulário e submete a obra
3. Sistema retorna QR Code da obra criada
4. Artista imprime o QR Code e coloca ao lado da peça física
5. Visitante escaneia o QR Code com o celular
6. Abre /artwork/{id} no navegador mobile
7. Vê a imagem, detalhes da obra
8. Clica em "Tenho interesse"
9. Abre conversa no WhatsApp com mensagem pré-preenchida
```

---

## Decisões Técnicas

- **SQLite** — Zero configuração, suficiente para protótipo.
- **SQLModel** — Integração nativa com FastAPI e Pydantic.
- **Sem upload de imagens** — O campo `image_url` aceita URLs externas (simplifica o protótipo). Imagens podem ser hospedadas em qualquer serviço (ex: Imgur, Cloudinary).
- **Sem autenticação no /admin** — Prioriza velocidade de desenvolvimento. Será adicionada em iteração futura.
- **QR Code gerado no frontend** — Usa `qrcode.react` para renderizar client-side, sem dependência extra no backend.

---

## Como Rodar

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Servidor em `http://localhost:8000`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Servidor em `http://localhost:5173`, com proxy para API.

---

## Fora de Escopo (v1 - Protótipo)

- Autenticação e autorização
- Upload de imagens (usa URLs externas)
- Edição/exclusão de obras
- Busca e filtros
- Paginação
- Deploy/produção
- Testes automatizados
