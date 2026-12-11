# Portfolio — Fatima Zahra Bendaoud

Portfolio responsive réalisé avec React, JavaScript, HTML et CSS.

## 1. Installation

Installe Node.js, ouvre ce dossier dans VS Code puis ouvre le terminal :

```bash
npm install
npm run dev
```

Ouvre ensuite l'adresse locale indiquée par Vite (souvent http://localhost:5173).

## 2. Personnalisation

- Ouvre `src/data.js` pour modifier l'e-mail, GitHub, LinkedIn, CV, compétences et descriptions.
- Remplace `public/profile-placeholder.svg` par ta photo sous le nom `photo.jpg`.
- Dans `src/App.jsx`, dans le composant `Hero`, remplace `src="/profile-placeholder.svg"` par `src="/photo.jpg"`.
- Vérifie les descriptions et technologies de chaque projet avant publication.
- Les liens de certificats sont déjà ajoutés. Vérifie qu'ils ouvrent bien tes certificats.

## 3. Publier sur GitHub Pages

Crée un dépôt GitHub, puis dans le terminal :

```bash
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin https://github.com/TON-UTILISATEUR/NOM-DU-DEPOT.git
git push -u origin main
```

Puis :

```bash
npm install
npm run deploy
```

Le site sera publié à l'adresse GitHub Pages du dépôt. Si tu changes le code plus tard, relance `npm run deploy`.

## 4. À compléter avant de partager

- Ton adresse e-mail professionnelle.
- Ton profil LinkedIn.
- Ton CV (facultatif).
- Ta vraie photo dans `public/`.
- Les descriptions et technologies exactes de tes projets.
