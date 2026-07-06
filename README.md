# 🎯 Diagnostic IA — Lead Magnet & Entonnoir Bootcamp

Outil de diagnostic personnalisé : l'utilisateur répond à 5 questions, laisse son
e-mail, et reçoit un diagnostic sur-mesure (diagnostic + 1 prompt expert + 3 teasers
+ appel à l'action Bootcamp), selon son profil et son défi principal.

Un **espace administrateur** (protégé par mot de passe) permet de voir les e-mails
collectés, d'analyser les réponses et d'exporter en CSV.

- **9 profils × 3 défis = 27 diagnostics** entièrement rédigés.
- Stack : **Next.js 14 (App Router) · TypeScript · Tailwind · Postgres (Neon)**.
- Déploiement **Vercel** en quelques minutes.

---

## 🚀 Déploiement sur Vercel (pas à pas)

### 1. Mettre le code sur GitHub
```bash
cd diagnostic-ia
git init
git add .
git commit -m "Diagnostic IA - version initiale"
# crée un repo sur github.com puis :
git remote add origin https://github.com/<toi>/diagnostic-ia.git
git push -u origin main
```

### 2. Importer le projet dans Vercel
1. Va sur [vercel.com](https://vercel.com) → **Add New… → Project**.
2. Importe le repo GitHub. Vercel détecte Next.js automatiquement — laisse les
   réglages par défaut. **Ne déploie pas encore** (ou redéploie après l'étape 3).

### 3. Ajouter la base de données Postgres (Neon)
1. Dans ton projet Vercel → onglet **Storage** → **Create Database** → **Postgres (Neon)**.
2. Connecte-la au projet. Vercel injecte automatiquement la variable
   **`DATABASE_URL`** (entre autres) dans l'environnement du projet.
   > La table `submissions` est créée automatiquement au premier envoi — rien à faire.

### 4. Définir les variables d'environnement admin
Dans ton projet Vercel → **Settings → Environment Variables**, ajoute :

| Variable         | Valeur                                              |
|------------------|-----------------------------------------------------|
| `ADMIN_PASSWORD` | Le mot de passe d'accès à `/admin` (choisis-le fort)|
| `ADMIN_SECRET`   | Une longue chaîne aléatoire (signe le cookie)       |

> Astuce pour générer un secret : `openssl rand -hex 32`

### 5. Déployer
Clique **Deploy** (ou **Redeploy** si tu avais déjà déployé). C'est en ligne 🎉

- Formulaire public : `https://<ton-projet>.vercel.app/`
- Espace admin : `https://<ton-projet>.vercel.app/admin`

---

## 🖥️ Développement local

```bash
npm install

# Récupère les variables d'env depuis Vercel (recommandé) :
npx vercel link      # relie le dossier au projet Vercel
npx vercel env pull .env.local

# … ou crée .env.local à la main à partir de .env.example
#   (DATABASE_URL, ADMIN_PASSWORD, ADMIN_SECRET)

npm run dev          # http://localhost:3000
```

> Sans `DATABASE_URL`, le formulaire s'affiche mais l'envoi échoue (message clair),
> et l'admin affiche un avertissement au lieu de planter.

---

## ✏️ Personnaliser

| Quoi                          | Où                                                        |
|-------------------------------|-----------------------------------------------------------|
| Textes des 27 diagnostics     | [`lib/content.ts`](lib/content.ts)                        |
| CTA final "Ça m'intéresse"    | [`app/components/ResultView.tsx`](app/components/ResultView.tsx) (bloc bootcamp) |
| Titre / accroche d'accueil    | [`app/page.tsx`](app/page.tsx)                            |
| Couleurs de la marque         | `theme.extend.colors.brand` dans [`tailwind.config.ts`](tailwind.config.ts) |
| Étapes du formulaire          | [`app/components/DiagnosticForm.tsx`](app/components/DiagnosticForm.tsx) |

Chaque diagnostic contient : `diagnosticTitle`, `diagnostic[]`, `quickWinTitle`,
`quickWinIntro`, `prompt`, `tools[]`, `otherLevers[]`, `bootcampTitle`,
`bootcamp[]`, `ctaLabel`. Le gras s'écrit en Markdown `**comme ceci**`.

---

## 🔐 Espace admin

- URL : `/admin` (redirige vers `/admin/login` si non connecté).
- Connexion via `ADMIN_PASSWORD`. La session est un cookie `httpOnly` signé
  (`ADMIN_SECRET`), valable 7 jours. Changer le mot de passe ou le secret
  déconnecte toutes les sessions.
- Fonctionnalités : KPIs (total, e-mails uniques, aujourd'hui, 7 jours),
  répartition par profil / défi / maturité, courbe de volume sur 14 jours,
  recherche + filtre par profil, **export CSV**, et lecture des réponses
  "baguette magique" (mine d'or pour vos appels de vente).

---

## 🗂️ Structure

```
app/
  page.tsx                    Page d'accueil + formulaire
  layout.tsx / globals.css    Layout & styles
  components/
    DiagnosticForm.tsx        Formulaire multi-étapes (branchement conditionnel)
    ResultView.tsx            Page de résultats "Générosité Totale"
    RichText.tsx              Rendu du gras Markdown
  api/
    submit/route.ts           Enregistre une réponse en base
    admin/login|logout        Authentification admin
  admin/
    page.tsx                  Dashboard (server, protégé)
    login/page.tsx            Écran de connexion
    AdminDashboard.tsx        UI analytics + table + CSV
lib/
  content.ts                  Les 9 profils & 27 diagnostics
  db.ts                       Accès Postgres (Neon)
  auth.ts                     Mot de passe & cookie de session
```

---

## 📦 Modèle de données (`submissions`)

| Colonne      | Type          | Description                          |
|--------------|---------------|--------------------------------------|
| `id`         | serial        | Identifiant                          |
| `created_at` | timestamptz   | Date de soumission                   |
| `email`      | text          | E-mail capturé                       |
| `profile_id` | text          | Profil choisi (Q1)                   |
| `pain_id`    | text          | Défi choisi (Q2)                     |
| `maturity`   | text          | Maturité IA (Q3)                     |
| `magic_wand` | text          | Réponse "baguette magique" (Q4)      |
| `user_agent` | text          | Navigateur (contexte)                |
| `referrer`   | text          | Provenance (contexte)                |
| `interested` | boolean       | A cliqué "Ça m'intéresse" (lead chaud) |
| `interested_at` | timestamptz | Date du clic d'intérêt               |

> **Entonnoir / leads** : l'e-mail est capturé à l'étape 5 (avant les résultats).
> Sur la page de résultats, le bouton **"Ça m'intéresse"** marque le lead comme
> `interested = true` — c'est ton signal de lead chaud pour le Bootcamp. Dans
> l'admin : KPI dédié, badge 🔥, filtre "Intéressés seulement" et colonne dans
> l'export CSV. Quand ton offre sera prête, tu pourras recontacter en priorité
> ces leads (et la mine d'or des réponses "baguette magique").
