# 🌿 Ivy — Agent IA Natif Android

<p align="center">
  <strong>Ivy</strong> est un agent IA natif Android qui s'exécute directement sur votre appareil.<br/>
  Terminal, filesystem, outils natifs — tout embarqué, aucune dépendance cloud.
</p>

---

## ✨ Fonctionnalités

- 🤖 **Agent IA conversationnel** — Interaction naturelle via un chatbot intelligent
- 📱 **Natif Android** — Fonctionne directement sur l'appareil, sans serveur distant
- 🖥️ **Terminal intégré** — Accès complet au filesystem et aux commandes système
- 🔧 **Outils natifs** — Manipulation de fichiers, exécution de commandes, et bien plus
- 🌍 **Multilingue** — Interface disponible en français et anglais (i18n intégré)
- 🎨 **Thème sombre** — Interface moderne et épurée avec thème dark par défaut
- 💰 **Page pricing** — Plans et tarification intégrés

## 🛠️ Tech Stack

| Outil | Rôle |
|-------|------|
| [React 18](https://react.dev) | UI framework |
| [Vite 5](https://vitejs.dev) | Build & dev server |
| [Express](https://expressjs.com) | Serveur SSR/proxy |
| [React Router v6](https://reactrouter.com) | Navigation SPA |

## 🚀 Démarrage rapide

```bash
# Cloner le repo
git clone https://github.com/ml87-maker/ivy-landing.git
cd ivy-landing

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

L'app est disponible sur `http://localhost:3000`.

## 📁 Structure du projet

```
ivy-landing/
├── public/              # Assets statiques
├── src/
│   ├── components/      # Composants réutilisables
│   │   ├── IvyBot.jsx
│   │   ├── IronmanAgent.jsx
│   │   ├── AnimatedBackground.jsx
│   │   └── Layout.jsx
│   ├── pages/           # Pages de l'application
│   │   ├── HomePage.jsx
│   │   ├── DownloadPage.jsx
│   │   └── PricingPage.jsx
│   ├── i18n/            # Internationalisation
│   │   ├── I18nProvider.jsx
│   │   └── translations.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── server.js
├── vite.config.js
├── vercel.json
└── package.json
```

## 🌐 Déploiement

Configuré pour [Vercel](https://vercel.com) via `vercel.json` :

```bash
npm run build
vercel --prod
```

## 🤝 Contribuer

1. Fork le projet
2. `git checkout -b feature/ma-feature`
3. `git commit -m 'feat: ma nouvelle feature'`
4. `git push origin feature/ma-feature`
5. Ouvre une Pull Request

## 📄 Licence

Voir le fichier [LICENSE](LICENSE) pour les détails.

---

<p align="center">
  Fait avec ❤️ par <a href="https://github.com/ml87-maker">ml87-maker</a>
</p>
