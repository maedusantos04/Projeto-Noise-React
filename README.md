# NOISE — Frontend React (`noise-react`)

Projeto frontend separado da API, seguindo a organização de pastas do projeto **Plot** e integrado à **MusicBank.WebAPI** (que roda separadamente no Visual Studio).

## Estrutura de pastas (`src/`)

```text
src/
├── api/          # Instância Axios (https://localhost:7148/api/) e serviços HTTP
├── assets/       # Imagens e artes do projeto
├── components/   # Componentes reutilizáveis (BannerHeroNoise, CardMusica, MenuLateral, etc.)
├── pages/        # Páginas (Home, Login, Detalhes, Musicas, Perfil, Usuarios, NaoEncontrada)
├── routes/       # Proteção de rotas (RotaProtegida)
├── services/     # Sessão JWT, formatadores e catálogo fallback
├── styles/       # Estilos globais (global.css)
├── types/        # Interfaces TypeScript
├── App.tsx
└── main.tsx
```

## Como rodar no VS Code

1. Inicie a **`MusicBank.WebAPI`** no Visual Studio (perfil `https` em `https://localhost:7148`).
2. Abra esta pasta (`C:\Users\53968819845\Downloads\noise-react`) no VS Code.
3. No terminal, execute:

```powershell
npm.cmd install
npm.cmd run dev
```

4. Acesse **`http://localhost:3000`**.
