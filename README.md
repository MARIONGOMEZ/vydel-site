# Vydel — site vitrine (vydel.fr)

Site statique hébergé par GitHub Pages. Il présente Vydel, application en version bêta limitée pour cabinets infirmiers libéraux (IDEL) : tournée partagée, transmissions, alertes et ordonnances. Vydel n’est pas un dossier médical et aucun hébergement de données de santé (HDS) n’est revendiqué.

## Pages

- `index.html` — accueil, fonctions, nouveautés, captures avec données fictives, offre et FAQ
- `essai.html` — invitation à l’essai gratuit de 14 jours
- `inscription.html` — déroulement de l’essai et de l’abonnement
- `resilier.html` — résiliation en ligne via l’espace client Stripe
- `mentions-legales.html`, `confidentialite.html`, `cgu.html` — pages légales
- `css/styles.css`, `js/config.js`, `images/` — styles, configuration des liens et images
- `CNAME`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `.nojekyll` — domaine, indexation et GitHub Pages

## Offre affichée

Essai gratuit de 14 jours, sans carte bancaire, puis 14,99 € par mois et par associé, y compris l’associé qui a créé le cabinet. Chaque associé a son propre abonnement mensuel, renouvelé automatiquement jusqu’à résiliation effective à la fin de la période déjà payée. Le remplaçant est gratuit (2 par cabinet), après validation par l’administrateur. Paiement par carte bancaire sur la page de paiement hébergée par Stripe, versé à Orva Labs.

## Règles éditoriales

- Ne pas inventer de mention de TVA, de numéro de téléphone ni de conformité réglementaire ou d’agrément HDS.
- Ne pas présenter Vydel comme ne contenant « rien de clinique » : transmissions, alertes, ordonnances et photos ajoutées par le cabinet peuvent contenir des données de santé. Rappeler de ne saisir que le strict nécessaire à la tournée.
- Qualifier le chiffrement, la dictée (reconnaissance vocale de l’appareil ou du navigateur) et l’Agent Vydel (textes préparés, pas d’intelligence artificielle générative).
- Nommer les prestataires connus dans la page Confidentialité : GitHub Pages, Cloudflare, Stripe, Resend, Photon, relais MQTT publics HiveMQ/EMQX/Mosquitto tant qu’ils sont utilisés, services push Apple/Google.
- Mettre à jour la date de dernière mise à jour des pages légales et `sitemap.xml` à chaque modification de contenu.
