# IMPÉRIUM CLUB VIP

Landing page estática pronta para publicar no GitHub Pages.

## Arquivos

- `index.html` — estrutura e metadados SEO.
- `styles.css` — visual responsivo e animações.
- `script.js` — configuração do WhatsApp e animações de entrada.
- `assets/imperium-club-hero.jpg` — imagem principal otimizada.

## Configurar o WhatsApp

Abra `script.js` e substitua `55SEUNUMERO` pelo telefone da IMPÉRIUM com DDI e DDD, somente números.

Exemplo:

```js
const WHATSAPP_NUMBER = "5516999999999";
```

## Publicar com GitHub Pages

1. Crie um repositório no GitHub.
2. Envie os arquivos desta pasta para a raiz do repositório, mantendo a pasta `assets`.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/(root)`, depois salve.

O GitHub exibirá o endereço público da página após a publicação.
