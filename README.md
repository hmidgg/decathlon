# Caméléon : la fiche produit qui change de forme

Nuit de l’Info 2026 · Défi Decathlon Digital « Description Produit Caméléon (Smart description) ».

**En une phrase :** une seule fiche produit qui se reconstruit selon l’article (une paire de chaussettes ≠ un vélo gravel) et selon le visiteur (débutant, confirmé, expert, avec un objectif libre), sans jamais pouvoir masquer ce qui touche à la sécurité ou au prix.

---

## 1. Ce que vous allez voir (démo en 2 minutes)

1. **Accueil** : deux fiches, les chaussettes RS 100 et le vélo Van Rysel GRVL AF.
2. **Chaussettes → « Fiche express »** : un ticket court. Pointure, nombre de paires (3 / 6 / 9), bouton d’achat visible sans défiler, impact CO₂ traduit en km de voiture.
3. **Vélo → « Fiche atelier »** : un dossier complet. Relevés (poids, charge max 110 kg, garantie, livraison, stock), conseiller de taille d’après votre taille en cm, composants, section « Avant de partir » avec un **tampon de sécurité** protégé, entretien et atelier.
4. **Profil visiteur** (bande sous l’en-tête de la fiche) : passez de *Standard* à *Débutant* puis *Expert*. La fiche se réorganise en direct : ton, spécifications en grille ou en pastilles, tests labo affichés ou masqués… Le niveau est dans l’URL (`?niveau=expert`), donc partageable.
5. **« Adapter la fiche »** : tapez un objectif (« aller au travail à vélo, 15 km de chemins »). L’IA (Gemini) ajoute une annotation personnalisée et réordonne les sections. L’annotation indique clairement si elle vient de l’IA ou du plan local de secours.
6. **Options de lecture** (dans l’en-tête de la fiche) : *Lecture zen* (seulement l’essentiel), taille du texte A− / A+, *Écouter* (synthèse vocale en français).
7. **Studio** (bouton en haut à droite) : le « carnet d’atelier » de la page. Vous y voyez les règles, celles qui se sont déclenchées, ce qu’elles ont fait ou ce qui a été refusé, le schéma JSON de la page et les faits disponibles. Vous pouvez désactiver une règle ou en écrire une nouvelle : la fiche change sous vos yeux.

> Essayez dans le Studio de supprimer l’avertissement 110 kg : le moteur refuse, et la trace l’affiche.

---

## 2. L’idée : la page est une donnée

Les deux fiches ne sont pas deux maquettes codées à la main. Le même moteur les produit à partir du JSON Decathlon :

```
JSON produit Decathlon
   │  1. validé par un schéma Zod (valeurs par défaut sûres, erreurs lisibles)
   ▼
Profil calculé (« personnalité » du produit)
   │  prix, nombre de fonctionnalités, limite d’usage, notice, niveau de pratique,
   │  garantie → score de complexité 0 à 1 → « grab-and-go » ou « expedition »
   ▼
Règles JSON  (quand <condition> alors <opérations>)
   │  + niveau du visiteur  + règle proposée par l’IA
   ▼
Schéma de page  { modèle, ton, blocs[] }
   ▼
Rendu générique (registre de 21 blocs)
```

- **Ajouter un produit** = déposer son JSON dans `src/testing/mocks/data/` et l’ajouter dans `src/testing/mocks/handlers/products.ts`. Aucun autre code : le moteur choisit seul sa forme.
- **Blocs protégés** : prix, bouton d’achat, avertissement de sécurité. Aucune règle, aucune édition du Studio, aucune proposition de l’IA ne peut les retirer.
- **Sections** : un titre et son contenu bougent toujours ensemble. L’IA ne peut pas laisser un titre orphelin.
- **Robustesse** : un type de bloc inconnu ou un bloc qui plante ne casse jamais la page. Une règle invalide saisie dans le Studio reste un brouillon et la page garde les dernières règles valides. Les règles s’exécutent une fois chacune, par priorité, donc pas de boucle possible.

---

## 3. Comment nous répondons aux niveaux du défi

| Niveau | Ce que fait Caméléon |
|---|---|
| **1. Interface à géométrie variable** | Le moteur de personnalité classe chaque produit et applique un modèle : *Fiche express* (chaussettes : lots, pointure, résistance) ou *Fiche atelier* (vélo : géométrie et taille, composants, disponibilité, atelier). |
| **2. Créativité UX & écosystème** | Conseiller de taille (taille en cm → taille de cadre, pointure → taille de chaussette), sélecteur de lots, CO₂ ramené en km de voiture, réservation d’atelier, conseils d’entretien et de stockage, garantie « cadre à vie », tampon de sécurité. |
| **3. Accessibilité** (bonus) | Navigation clavier complète, lien d’évitement, anneaux de focus visibles, HTML sémantique (titres hiérarchisés, `fieldset`/`legend`, `dl`), contrastes WCAG AA, annonces `aria-live`, mouvement réduit respecté. Modes adaptatifs : *Lecture zen*, taille du texte, lecture audio. |
| **4. IA contextuelle** (bonus) | L’IA ne discute pas : elle **réécrit la page**. Gemini renvoie un plan JSON contraint par schéma (ton, annotation, sections à mettre en avant ou masquer, mode d’affichage des specs). Le plan est validé (Zod) puis appliqué comme une règle comme les autres, protections comprises. |

---

## 4. L’IA en détail

- **Ce qui est envoyé** : seulement des données catalogue publiques (nom, accroche, bénéfices, composants, sports) + le niveau et l’objectif saisi. Jamais le JSON brut.
- **Où est la clé** : uniquement côté serveur (fonction Vercel `api/personalize.ts`). Elle n’apparaît jamais dans le code du navigateur.
- **Modèles** : offre gratuite Gemini, essayés dans l’ordre `gemini-3.8-flash` puis `gemini-3.1-flash-lite`, 12 s maximum chacun, sans relance. Modifiable avec `GEMINI_MODEL`.
- **Si l’IA ne répond pas** (pas de clé, quota gratuit atteint, modèles surchargés, réponse invalide) : un plan local est appliqué à la place, étiqueté « résumé local (sans IA) ». La démo ne casse jamais.
- **Injection de consigne** : l’objectif du visiteur est traité comme une donnée. Et même une réponse détournée ne pourrait toucher qu’à cette fiche, dans les limites du schéma et des blocs protégés.
- Sur l’offre gratuite, Google peut utiliser les requêtes pour améliorer ses produits.

---

## 5. Direction visuelle : « Fiche atelier »

Chaque produit reçoit sa fiche d’atelier Decathlon, remplie pour cet article et ce visiteur : bandeau bleu Decathlon avec numéro de fiche, champs à étiquettes condensées, relevés chiffrés à position fixe, talon détachable (prix, quantité, achat) séparé par une perforation, tampons pour la sécurité et l’annotation. Typographies Barlow et Barlow Condensed, auto-hébergées. La couleur du produit teinte le fond de la photo ; les actions restent bleu Decathlon. Contexte produit : [`PRODUCT.md`](PRODUCT.md).

Thème national de la Nuit de l’Info 2026 : pas encore annoncé au moment de l’écriture. La fiche a été conçue pour l’accueillir sans refonte.

---

## 6. Lancer le projet

Prérequis : Node 20+ et Yarn 1.22.

```bash
cp .env.example .env
yarn install
yarn dev
```

Ouvrir http://localhost:3000.

**IA (facultatif)** : clé gratuite sur https://aistudio.google.com/apikey, à mettre dans `.env` (jamais préfixée `VITE_`) :

```
GEMINI_API_KEY=votre-clé
```

Sans clé, tout fonctionne avec le plan local.

**Déploiement Vercel** : importer le dépôt avec *Root Directory* = `chameleon`, puis ajouter `GEMINI_API_KEY` dans les variables d’environnement du projet. `vercel.json` gère le build, les routes et la fonction `api/`.

**Vérifications** : `yarn test` (31 tests), `yarn check-types`, `yarn lint`, `yarn test-e2e` (Playwright).

---

## 7. Où regarder dans le code

| Fichier | Rôle |
|---|---|
| `src/features/products/lib/personality.ts` | Profil du produit : complexité, guide des tailles, relevés |
| `src/features/products/engine/meta.ts` | Schéma Zod du JSON produit, rôle de chaque champ |
| `src/features/products/engine/page-schema.ts` | Schéma de page : blocs, régions, sections, `protected`, `essential` |
| `src/features/products/engine/rules.ts` | Moteur de règles : conditions, opérations, trace |
| `src/features/products/engine/default-rules.ts` | Les règles par défaut (les deux fiches sont des jeux de règles) |
| `src/features/products/engine/ai-plan.ts` | Plan IA : schéma, prompt, conversion plan → règle, plan local |
| `server/personalize.ts` · `api/personalize.ts` | Appel Gemini côté serveur, fonction Vercel |
| `src/features/products/components/blocks/` | Registre des blocs et rendu de la fiche |
| `src/features/products/components/studio-panel.tsx` | Le Studio |

Base technique : structure [bulletproof-react](https://github.com/alan2207/bulletproof-react/tree/master/apps/react-vite) (React 18, React Router 7, TanStack Query, Tailwind, Zod, MSW pour servir les données produit).
