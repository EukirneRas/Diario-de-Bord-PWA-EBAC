# 📖 Diário de Bordo

Um Progressive Web App (PWA) simples para registrar atividades diárias — com título, descrição e data — que funciona **offline** e pode ser **instalado na tela inicial** do celular ou desktop.

## Funcionalidades

- ✅ Criar entradas com título, descrição e data
- ✅ Listar entradas registradas (mais recentes primeiro)
- ✅ Remover entradas
- ✅ Persistência local dos dados via `localStorage`
- ✅ Funciona offline (App Shell em cache via Service Worker)
- ✅ Instalável na tela inicial (`beforeinstallprompt`)
- ✅ Interface responsiva (mobile e desktop)

## Estrutura do projeto

```
diario-de-bordo/
├── index.html
├── style.css
├── script.js
├── manifest.json
├── service-worker.js
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## Como rodar localmente

Service Workers exigem um servidor (não funcionam abrindo o `index.html` direto via `file://`). Use qualquer servidor estático, por exemplo:

```bash
# usando Python
python3 -m http.server 8080

# ou usando Node.js
npx serve .
```

Depois acesse `http://localhost:8080` no navegador.

## Como testar como PWA

1. Abra o app no Chrome.
2. Abra o DevTools (`F12`) → aba **Lighthouse** → categoria **Progressive Web App** → *Analyze page load*.
3. Verifique também na aba **Application**:
   - **Manifest**: deve exibir nome, ícones e cores corretamente.
   - **Service Workers**: deve mostrar o worker registrado e ativo.
   - **Cache Storage**: deve conter os arquivos do App Shell.
4. Para testar o modo offline: DevTools → aba **Network** → marque **Offline** → recarregue a página. O app deve continuar funcionando e as entradas salvas devem continuar visíveis.
5. Para testar a instalação: o botão **"Instalar aplicativo"** aparece no topo quando o navegador dispara o evento `beforeinstallprompt` (Chrome/Edge desktop e Android).

## Deploy

Este projeto é 100% estático (HTML/CSS/JS), então pode ser publicado facilmente em:

- **GitHub Pages** (Settings → Pages → branch `main`/`master`, pasta `/root`)
- **Vercel** (importar o repositório, sem configuração de build necessária)
- **Netlify** (arrastar a pasta ou conectar o repositório)

> ⚠️ Importante: o `manifest.json` e o `service-worker.js` usam caminhos relativos (`./`), então o app funciona tanto na raiz do domínio quanto em um subdiretório (como no GitHub Pages: `usuario.github.io/repositorio/`).

## Link do deploy

_Adicione aqui o link da aplicação publicada após o deploy._

## Tecnologias

- HTML5, CSS3 (responsivo, sem frameworks)
- JavaScript puro (Vanilla JS)
- Web APIs: `localStorage`, Service Worker, Web App Manifest, `beforeinstallprompt`
