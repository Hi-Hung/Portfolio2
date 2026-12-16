# Modèles à remplir pour enrichir le portfolio

Règle d'or : n'écris que ce qui est vrai. « Je n'ai pas encore compris X » est une phrase acceptable, elle montre que tu sais où tu en es.

## 1. Fiche de TP (à coller dans projets.html, dans le bloc commenté de chaque projet)

- **Objectif :** ce que le TP demandait, en une phrase.
- **Ce que j'ai fait :** les étapes que tu as réalisées toi-même (3 à 5 lignes).
- **Ce qui a coincé :** une erreur ou un blocage réel, et comment tu l'as résolu.
- **Ce que j'ai retenu :** une chose que tu referais autrement ou que tu as comprise.
- **Capture ou schéma :** topologie Packet Tracer, sortie d'une commande de test. Masque IP publiques, noms d'utilisateur réels, clés et mots de passe. Dépose l'image dans un dossier `img/`.

## 2. Entrée de veille mensuelle (à ajouter dans veille.html)

- **Source et date :** nom du site, date exacte de l'article.
- **Lien :** l'URL de l'article lui-même, pas la page d'accueil.
- **En 3 lignes :** ce que dit l'article, avec tes mots.
- **Mon avis :** pourquoi c'est utile pour toi (lien avec un TP ou ton serveur).
- **Ce que je vérifie ensuite :** une action concrète (tester une option, relire une config).

## 3. README pour ton GitHub (https://github.com/Hi-Hung)

Un dépôt par TP ou projet réel, avec un `README.md` court :

- Titre et contexte (cours, date).
- Ce que contient le dépôt (fichiers de config commentés, scripts, schémas).
- Comment le reproduire (étapes, versions utilisées).
- Ce que j'ai appris / ce qui reste à améliorer.

Ne publie jamais de mots de passe, clés privées ou adresses IP internes sensibles.

## 4. Page « Comment ce site est hébergé » (hebergement.html)

Complète la page avec les faits réels, même simples : type de machine, distribution Linux, serveur web utilisé, HTTPS ou non, comment tu t'y connectes (SSH par clés ?), comment tu sauvegardes.

## 5. Niveaux des outils (cv.html)

J'ai attribué un niveau à chaque outil à partir de ton CV (utilisé de mon côté, vu en TP, notions). Relis-les et corrige : change la classe `lv-u`, `lv-t` ou `lv-n` de l'élément concerné.

## 6. Vérifications avant mise en ligne

- URL exactes et dates des 3 articles de veille.
- Contenu de chaque fiche projet (ce que tu as réellement fait).
- Section « En ce moment » sur l'accueil : garde seulement ce qui est vrai.
- Polices : dépose les `.woff2` dans `fonts/` et décommente les `@font-face` de style.css (facultatif).
