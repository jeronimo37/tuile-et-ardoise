# Tuile & Ardoise

Site statique Astro 7 de [Tuile & Ardoise](https://www.tuile-et-ardoise.fr/), à Crissay-sur-Manse.

## Ouvrir le site chez vous

Ouvrez ce dossier dans VS Code. Dans le menu **Terminal → Exécuter la tâche**, choisissez **Ouvrir Tuile & Ardoise en local**. Le navigateur s’ouvre automatiquement. Enregistrez une modification pour la voir à l’écran. Pour arrêter le serveur, utilisez Ctrl+C dans son terminal.

Après une copie sur un nouvel ordinateur, installez Node.js (version testée dans `.node-version`) et lancez `npm ci` dans le terminal du projet avant de démarrer. Les dépendances sont déjà installées dans le dossier de travail d’origine.

| Commande | Utilisation |
| --- | --- |
| `npm run dev -- --host 127.0.0.1 --open` | Développer et afficher le site |
| `npm run build` | Produire la version statique dans `dist/` |
| `npm run preview` | Contrôler cette version avant publication |

## Remplacer plus tard le site via GitHub

La branche locale `refonte-2027` part du dernier commit du dossier fourni, `bc5fb6e`. Le dépôt configuré est [jeronimo37/tuile-et-ardoise](https://github.com/jeronimo37/tuile-et-ardoise). Le site actuel garde ses cinq adresses. L’adresse supplémentaire `/contact-devis/` redirige vers `/contact/`.

1. Vérifiez le contenu, le calendrier d’ouverture et les coordonnées. Si vous modifiez des fichiers dans VS Code, enregistrez-les et validez ces changements dans **Contrôle de code source** sur `refonte-2027`.
2. Lancez `npm run build`. En l’absence de chantiers, Astro peut signaler que la collection est vide.
3. Quand vous souhaiterez transférer cette version, utilisez **Publier la branche** dans VS Code ou les commandes ci-dessous. Elles envoient la branche de travail. Un hébergeur configuré pour les aperçus peut alors créer une adresse de test.

```sh
git fetch origin
git push -u origin refonte-2027
```

4. Sur GitHub, ouvrez une demande de fusion (*pull request*) de `refonte-2027` vers `main`. Examinez les différences et l’éventuel aperçu. Si des modifications sont arrivées sur `main` entre-temps, conservez-les lors de la résolution des conflits.
5. Fusionnez seulement le jour voulu. Si Cloudflare suit la branche `main`, cela peut déclencher le remplacement du site public. Conservez les réglages existants du domaine. Le projet utilise `npm run build` et le dossier de sortie `dist`. La configuration Wrangler est conservée.
6. Contrôlez les cinq pages sur le domaine public après déploiement. Si nécessaire, utilisez **Revert** sur la demande de fusion pour préparer un retour à la version précédente.

Le ZIP des sources ne contient ni historique Git, ni dépendances, ni configuration privée. Pour publier la branche, utilisez le dossier de travail ouvert dans VS Code.

## Modifier les informations

- Coordonnées, secteur et annonce d’ouverture dans [src/data/entreprise.ts](src/data/entreprise.ts). Une fois l’entreprise ouverte, mettez `ouverturePrevue: ''` et actualisez les mentions de création dans les pages d’information.
- Titres et descriptions des pages principales dans [src/data/referencement.ts](src/data/referencement.ts). Le comparatif local des propositions est accessible sur [la page de relecture](http://127.0.0.1:4321/apercu-seo/) pendant le développement. Il est exclu du site compilé.
- Textes dans [src/pages](src/pages), grand bandeau dans [Hero.astro](src/components/Hero.astro), en-tête et pied de page dans [MainLayout.astro](src/layouts/MainLayout.astro).
- Demande de devis dans [contact.astro](src/pages/contact.astro). Le visiteur vérifie son message puis l’envoie depuis sa messagerie ou le copie. Aucune inscription à Formspree et aucun stockage sur le serveur. Testez la réception dans la boîte de l’entreprise avant le lancement.
- Logo original dans `public/images/Logo tuile et ardoise.png`. La version affichée est `public/images/logo.webp`. Les [visuels d’illustration](docs/visuels.md) sont indépendants des photos de chantier.
- Avant publication, vérifiez aussi les prestations et complétez les informations légales de l’entreprise et de l’hébergeur. Elles ne figuraient pas dans les pages fournies.

## Ajouter une réalisation

La configuration [Pages CMS](.pages.yml) est conservée. Dans la collection **Réalisations**, renseignez un titre, la commune et la photo principale. Ajoutez si besoin une description et des photos supplémentaires. L’option **Mettre en avant sur l’accueil** affiche le chantier parmi les trois mis en avant.

Vous pouvez aussi déposer les photos dans `public/images/realisations/` et créer un fichier Markdown dans `src/content/realisations/` sur ce modèle, en remplaçant les valeurs.

```md
---
title: "Titre du chantier"
location: "Commune"
category: "Couverture"
cover: "/images/realisations/photo.webp"
gallery: []
featured: true
---
Description des travaux.
```

Les autres catégories prévues sont Charpente, Rénovation et Réparation. Le champ facultatif `date` au format AAAA-MM-JJ sert au classement.
