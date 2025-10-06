# Eliabricot — Site de poèmes (starter)

Un mini-site simple pour répertorier tes poèmes, avec **Like/Dislike** (stockés côté navigateur via `localStorage`) et une **esthétique douce/mystique**.

> ⚠️ Cette version **ne nécessite pas de serveur** : les compteurs sont donc **locaux à chaque visiteur** (ils ne s’additionnent pas entre les gens). Pour des **likes globaux**, voir la section **Aller plus loin (Supabase)** plus bas.

---

## Comment l’utiliser

1. **Décompresse** l’archive.
2. Mets ton **fond d’écran** dans `images/your-background.jpg` (ou change le chemin dans :  
   – `index.html` sur l’attribut `data-background` du `<body>`  
   – ou `styles.css` sur la variable `--bg-image`).
3. Ouvre `index.html` dans ton navigateur pour tester.
4. Édite `app.js` : ajoute/modifie des poèmes dans le tableau `POEMS`.

### Ajouter un poème

Dans `app.js`, ajoute un objet dans `POEMS` :

```js
{
  id: "mon-id-unique",
  title: "Titre",
  date: "2025-10-06",
  tags: ["nocturne", "doux"],
  body: `Texte du poème
sur plusieurs lignes si tu veux.`
}
```

> L’`id` doit être **unique**. `body` accepte les retours à la ligne.

### Fond qui remplit TOUTE la page (tél + PC)

C’est géré via :

```css
body {
  background-image: var(--bg-image);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}
```

Tu peux modifier l’image :  
- soit en changeant l’attribut HTML : `<body data-background="images/your-background.jpg">`  
- soit en remplaçant la valeur CSS : `--bg-image: url('images/your-background.jpg')` dans `styles.css`.

### Like / Dislike

- Les boutons sont **mutuellement exclusifs** (tu ne peux pas liker et disliker en même temps).
- Ton vote est **retenu** sur ton appareil grâce à `localStorage`.
- Les nombres affichés sont **locaux** à chaque visiteur dans cette version statique.

### Mode clair/sombre

Clique sur “mode clair/sombre” en bas : c’est instantané et mémorable si tu veux (tu peux l’ajouter au `localStorage` si besoin).

---

## Déployer gratuitement

Tu peux publier ce site **gratuitement** via :

- **GitHub Pages** (statique, très simple)
- **Netlify** ou **Vercel** (drag & drop du dossier, ou connexion à GitHub)

---

## Aller plus loin (vrais likes globaux)

Quand tu voudras des **compteurs partagés entre tous les visiteurs**, le plus simple est d’ajouter une petite base avec **Supabase** (gratuite) :

1. Crée un projet Supabase, une table `poem_votes` et une table `poem_counts` avec RLS adapté.
2. Expose une **clé anonyme (public)** côté front pour appeler un petit endpoint (ou directement Supabase JS).  
3. À chaque vote, tu envoies une requête `insert`/`upsert` et tu récupères les **vrais compteurs**.

*(Je peux te fournir le script clé en main si tu veux.)*

---

## Structure

```
/ (racine)
├─ index.html
├─ styles.css
├─ app.js
└─ images/
   └─ your-background.jpg (mets ton image ici)
```

---

## Crédit

Design & starter par toi (+ un petit coup de pouce IA). ✦
