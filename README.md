# GTAVI Hub

Site estilo Vice City para informações sobre GTA VI, comunidade e descontos.

## Como rodar

1. Instale dependências:
   ```bash
   npm install
   ```
2. Inicie em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse `http://localhost:3000`

## Deploy

Este projeto está pronto para deploy no Vercel.

Passos para deploy gratuito:

1. Crie um repositório Git e faça commit do projeto.
2. Acesse https://vercel.com e conecte sua conta GitHub/GitLab/Bitbucket.
3. Importe o repositório do projeto.
4. Configure o framework como `Next.js`.
5. Adicione a variável de ambiente opcional se quiser o chatbot IA:
   - `OPENAI_API_KEY`
6. Clique em **Deploy**.

> O arquivo `vercel.json` já foi adicionado para garantir o build correto.

## Configuração local

Copie `.env.example` para `.env.local` e adicione sua chave OpenAI:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## Recursos

- Landing page com estilo neon Vice City
- Seção de lançamento e comunidade
- Descobridor de descontos com links afiliados
- Chatbot IA gerido por API
- Bloco premium para monetização
