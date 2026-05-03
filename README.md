# JumiClone — Marketplace E-commerce Africaine 🛍️

Une marketplace e-commerce complète inspirée de Jumia, construite avec Next.js 14 et Tailwind CSS.

## 🖼️ Aperçu

> Site de vente en ligne avec pages d'accueil, détail produit, panier et checkout — charte graphique orange inspirée Jumia.

## 🚀 Fonctionnalités

- 🏠 **Page d'accueil** — Hero banner, catégories, ventes flash avec countdown, grille de produits
- 🛍️ **20 produits** — 5 catégories (Électronique, Mode, Maison, Beauté, Sport)
- 📦 **Page produit** — Galerie images, specs, avis, produits similaires
- 🛒 **Panier** — Gestion quantités, calcul livraison, localStorage
- 💳 **Checkout** — Formulaire livraison, paiement Mobile Money / Carte / Livraison
- 🔍 **Recherche** — Filtre par nom et catégorie

## 🛠️ Stack

- **Framework**: Next.js 14 App Router
- **Style**: Tailwind CSS
- **State**: React Context + useReducer
- **Icons**: Lucide React
- **Data**: JSON statique (aucun backend)

## ⚡ Lancer en local

```bash
git clone https://github.com/votre-username/jumiclone.git
cd jumiclone
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## 🌐 Déployer sur Vercel

### Option A — Interface Web (recommandé)
1. Pusher le repo sur GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. Cliquer "New Project" → importer depuis GitHub
4. Cliquer "Deploy" (zero config requis)

### Option B — CLI
```bash
npm i -g vercel
vercel --prod
```

## 📁 Structure

```
jumiclone/
├── app/
│   ├── layout.tsx         # Layout global
│   ├── page.tsx           # Page d'accueil
│   ├── products/[id]/     # Détail produit
│   ├── cart/              # Panier
│   └── checkout/          # Finaliser commande
├── components/
│   ├── CartContext.tsx     # State panier global
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── HeroBanner.tsx
│   ├── CategoryGrid.tsx
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   └── FlashSale.tsx
└── data/
    └── products.ts        # 20 produits mock
```

## 🔧 Variables d'environnement

Aucune variable d'environnement requise pour cette version. Le site fonctionne avec des données statiques.

## 📝 Licence

MIT — Libre d'utilisation et de modification.
