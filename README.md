# EcoPontos

Plataforma de engajamento comunitário para incentivar o descarte correto de lixo. Moradores fotografam o descarte adequado (lixeira, caçamba de entulho), enviam pelo site e, após aprovação, acumulam pontos que podem ser trocados por descontos em comércios parceiros do bairro.

> Projeto de extensão universitária — disciplina **Projeto de Extensão I - Análise e Desenvolvimento de Sistemas**, curso CST em Análise e Desenvolvimento de Sistemas na **Anhanguera/Ampli**.

---

## Objetivos

- Conscientizar a comunidade sobre o descarte correto de resíduos
- Criar um sistema de recompensas para estimular boas práticas ambientais
- Conectar moradores a comércios locais parceiros

## ODS da ONU relacionados

- **ODS 11** — Cidades e Comunidades Sustentáveis
- **ODS 12** — Consumo e Produção Responsáveis
- **ODS 3** — Saúde e Bem-Estar

---

## Funcionalidades

- Cadastro e login de moradores
- Envio de fotos de descarte com categorização (orgânico, reciclável, entulho, especial)
- Compressão automática de imagem antes do upload
- Sistema de aprovação/reprovação pelo administrador
- Gamificação com níveis: Eco Iniciante → Eco Guardião → Eco Herói → Eco Lenda
- Resgate de pontos por descontos em parceiros locais com geração de código único
- Página pública de parceiros
- Perfil do usuário com histórico de atividades
- Sistema de notificações toast
- Design dark mode premium responsivo

---

## Tecnologias utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 19 | Framework frontend |
| Vite | 8 | Bundler e dev server |
| React Router DOM | 7 | Roteamento SPA |
| Tailwind CSS | 4 | Estilização utilitária |
| Lucide React | latest | Ícones |
| localStorage | — | Persistência de dados (simulada) |

---

## Como rodar localmente

```bash
# instalar dependências
npm install

# dev server em http://localhost:5173
npm run dev

# build de produção
npm run build
```

### Credenciais de teste

| Perfil | Email | Senha |
|---|---|---|
| Admin | admin@ecopontos.com | admin123 |
| Morador | qualquer cadastro | — |

---

## Estrutura do projeto

```
src/
├── contexts/
│   ├── AppContext.jsx      # estado global, lógica de negócio, localStorage
│   └── ToastContext.jsx    # sistema de notificações
├── components/
│   └── Navbar.jsx          # barra de navegação responsiva
└── pages/
    ├── Home.jsx            # landing page
    ├── Login.jsx           # autenticação
    ├── Register.jsx        # cadastro
    ├── Dashboard.jsx       # painel do morador
    ├── Submit.jsx          # envio de foto de descarte
    ├── Rewards.jsx         # resgate de pontos
    ├── Admin.jsx           # painel de moderação
    ├── Partners.jsx        # parceiros (público)
    ├── Profile.jsx         # perfil do usuário
    └── NotFound.jsx        # página 404
```

---

## Próximos passos — Fase 2

Esta versão utiliza **localStorage** para simular o banco de dados, sem backend real. A próxima fase do projeto prevê:

- **Web API em C# .NET** — backend RESTful com autenticação JWT, endpoints para gerenciamento de usuários, submissões, pontos e parceiros
- **Banco de dados SQL Server** — modelagem relacional completa substituindo o localStorage
- **Upload real de imagens** — armazenamento em servidor ou serviço de blob storage
- **Deploy integrado** — frontend no Vercel + API hospedada em servidor Windows

---

## Autor

**Gustavo Jesus**
