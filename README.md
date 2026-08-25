# ARCTIC — La fraîcheur, autrement.

Site vitrine et générateur de devis pour ARCTIC, une entreprise de climatisation résidentielle et professionnelle.

Le site est un projet **100 % statique** (HTML / CSS / JavaScript, sans framework ni build), pensé pour être déployé instantanément sur **GitHub Pages**, sans aucune installation ni compilation.

---

## 1. Structure du projet

```
arctic-site/
├── index.html                 → page principale (toutes les sections)
├── mentions-legales.html      → page légale (modèle à personnaliser)
├── confidentialite.html       → politique de confidentialité (modèle)
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css              → design system complet
├── js/
│   ├── config.js              → ⚙️ TOUTES les infos modifiables (voir §3)
│   ├── main.js                → interactions générales (menu, reveal, FAQ, slider)
│   └── quote-form.js          → logique du configurateur de devis + estimation
└── assets/
    └── favicon.svg
```

Aucune dépendance externe à installer : seule une police Google Fonts est chargée via CDN dans `css/style.css`.

---

## 2. Déployer sur GitHub Pages (en 5 minutes)

1. Créez un nouveau repository GitHub (public), par exemple `arctic-site`.
2. Ajoutez tous les fichiers de ce dossier à la racine du repository (via l'interface GitHub "Add file → Upload files", ou en ligne de commande) :
   ```bash
   git init
   git add .
   git commit -m "Site ARCTIC"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USERNAME/arctic-site.git
   git push -u origin main
   ```
3. Sur GitHub, allez dans **Settings → Pages**.
4. Dans **Build and deployment**, choisissez **Source : Deploy from a branch**, puis **Branch : main / (root)**.
5. Enregistrez. Après une minute, votre site est disponible à l'adresse :
   ```
   https://VOTRE-USERNAME.github.io/arctic-site/
   ```

### Nom de domaine personnalisé (optionnel)
Dans **Settings → Pages → Custom domain**, indiquez votre domaine (ex. `www.arctic-climatisation.fr`) et suivez les instructions GitHub pour configurer les enregistrements DNS. Un fichier `CNAME` sera créé automatiquement.

### Mettre à jour les URLs de SEO
Avant mise en ligne, remplacez `https://votre-domaine-ou-username.github.io/arctic-site/` par votre URL réelle dans :
- `index.html` (balises `<link rel="canonical">` et Open Graph)
- `robots.txt`
- `sitemap.xml`

---

## 3. Modifier les informations du site

**Toutes** les informations amenées à changer souvent sont centralisées dans **`js/config.js`** :

- nom, signature de marque
- téléphone, email, adresse, horaires
- réseaux sociaux
- zone d'intervention
- délai d'installation annoncé
- **fourchettes de prix de l'estimation indicative** (`pricing.base`)
- métadonnées SEO

Modifiez ce fichier, enregistrez, et republiez (`git push`) : aucune autre modification n'est nécessaire pour ces éléments.

Certaines informations sont aussi affichées en dur dans `index.html` (adresse dans le bloc `.contact-card`, numéro de téléphone dans le footer) : `js/main.js` les synchronise automatiquement avec `config.js` au chargement de la page pour les liens `tel:` et `mailto:`. Si vous changez l'adresse postale ou les horaires, mettez également à jour le texte correspondant directement dans `index.html` (section Contact) et le JSON-LD en haut du fichier.

---

## 4. Le configurateur de devis

Le formulaire (`#devis`) est un parcours en 7 étapes géré par `js/quote-form.js` :

1. Profil (particulier / professionnel)
2. Type de projet
3. Nombre de pièces
4. Besoin (climatisation simple, réversible, multi-split, indécis)
5. Informations sur le logement
6. Coordonnées
7. Message libre + estimation indicative + consentement

À l'étape 7, une **estimation indicative** est calculée à partir des fourchettes définies dans `config.js` (`pricing.base`). Elle est toujours accompagnée d'un avertissement rappelant qu'il ne s'agit pas d'un prix ferme.

### Connecter l'envoi réel du formulaire
Actuellement, la soumission du formulaire écrit les données dans la console du navigateur (`console.log`) et affiche l'écran de confirmation — il n'y a **aucun envoi réseau** par défaut (site 100 % statique).

Pour recevoir réellement les demandes, deux options simples :

- **Formspree / Getform / Basin** (aucun backend à héberger) : créez un compte, récupérez votre endpoint, et dans `js/quote-form.js`, remplacez le bloc `console.log("ARCTIC — nouvelle demande...")` par un appel `fetch()` vers cet endpoint avec `payload` en JSON.
- **Votre propre API** : même principe, en pointant `fetch()` vers votre service.

---

## 5. Personnalisation visuelle

Le design system est entièrement défini via variables CSS en tête de `css/style.css` (`:root`) :

- `--ink`, `--paper`, `--glacier`, `--cold` : palette de couleurs
- `--f-display`, `--f-body`, `--f-mono` : typographies
- `--section-pad`, `--gutter` : rythme et espacements

Les illustrations (hero, section "Les étés ne sont plus les mêmes", comparateur avant/après) sont des **SVG dessinés sur-mesure** (schémas architecturaux minimalistes), volontairement choisis à la place de photographies génériques de banque d'images. Vous pouvez les remplacer par de vraies photographies professionnelles :

- remplacez le `<svg>...</svg>` par une balise `<img src="assets/....jpg" alt="...">` équivalente ;
- conservez les dimensions/`aspect-ratio` définis en CSS pour ne pas casser la mise en page ;
- privilégiez des visuels d'intérieurs contemporains, d'unités murales élégantes et de détails architecturaux, en cohérence avec la direction artistique du site (voir brief).

---

## 6. Accessibilité & performance

- Navigation clavier complète (focus visible, `aria-expanded`, `role="slider"` sur le comparateur).
- `prefers-reduced-motion` respecté : les animations sont désactivées si l'utilisateur le demande.
- Aucune dépendance JavaScript lourde : le site charge en quelques centaines de kilo-octets.
- Responsive repensé pour mobile (menu plein écran, CTA flottant, grilles réorganisées), pas une simple réduction du desktop.

---

## 7. Prochaines étapes suggérées

- [ ] Remplacer les illustrations SVG par de vraies photographies (voir §5).
- [ ] Personnaliser `mentions-legales.html` et `confidentialite.html` avec les informations juridiques exactes (SIRET, capital, etc.) — à faire valider par un professionnel du droit.
- [ ] Connecter l'envoi du formulaire à un service réel (voir §4).
- [ ] Ajouter une image Open Graph (`assets/og-image.jpg`, 1200×630px recommandé) et mettre à jour la balise correspondante dans `index.html`.
- [ ] Vérifier et ajuster les fourchettes de prix dans `js/config.js` selon votre grille tarifaire réelle.
