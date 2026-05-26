# Galeria Digital - Artista do Barro

Protótipo de galeria digital para exposição e venda de obras de arte artesanais. Artistas cadastram peças, geram QR Codes para cada obra, e visitantes demonstram interesse via WhatsApp — tudo otimizado para mobile.

## Stack

- **Backend:** Python + FastAPI 0.136.3 + SQLModel + SQLite
- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS
- **QR Code:** qrcode.react (client-side)

## Como rodar

### Pré-requisitos

- Python 3.12+
- Node.js 18+

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Servidor em `http://localhost:8000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Servidor em `http://localhost:5173` (proxy automático para a API)

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Galeria com grid responsivo de todas as obras |
| `/artwork/:id` | Detalhe da obra (mobile-first) com botão WhatsApp |
| `/admin` | Formulário para cadastro + geração de QR Code |

## API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/artworks` | Lista todas as obras |
| GET | `/api/artworks/{id}` | Retorna uma obra específica |
| POST | `/api/artworks` | Cria uma nova obra |

### Exemplo de payload (POST)

```json
{
  "title": "Vaso Rústico Colonial",
  "description": "Peça artesanal feita em argila natural",
  "artist_name": "Maria da Cerâmica",
  "image_url": "https://exemplo.com/foto.jpg",
  "whatsapp_number": "5511999999999"
}
```

## Fluxo de uso

1. Artista acessa `/admin` e cadastra uma obra
2. Sistema gera um QR Code apontando para a página da obra
3. Artista imprime o QR Code e coloca ao lado da peça física
4. Visitante escaneia o QR Code com o celular
5. Visualiza detalhes da obra e clica em "Tenho interesse"
6. Abre conversa no WhatsApp com mensagem pré-preenchida

## Estrutura do projeto

```
├── backend/
│   ├── main.py           # App FastAPI + rotas + CORS
│   ├── models.py         # Modelo Artwork (SQLModel)
│   ├── database.py       # Engine SQLite + sessão
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.tsx       # Router principal
│   │   ├── index.css     # Tailwind + tema clay
│   │   └── pages/
│   │       ├── Gallery.tsx        # Grid de obras
│   │       ├── ArtworkDetail.tsx  # Detalhe + WhatsApp CTA
│   │       └── Admin.tsx          # Formulário + QR Code
│   └── vite.config.ts    # Proxy /api → backend
└── PRD.md
```
