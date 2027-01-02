---
title: Conseils pour l'éditeur
description: "Recettes pratiques pour l'édition quotidienne : liens profonds vers les parties de contenu, pagination, images et fichiers du centre de fichiers, formulaires, recherche et contenu multilingue."
sidebar_position: 1
---

# Conseils pour l'éditeur

Petites recettes qui accélèrent le travail de contenu quotidien : lier directement un paragraphe, découper les longs articles en pages, utiliser les images du centre de fichiers sans ressaisir d'URL et éviter les pièges habituels avec les formulaires, la recherche et les langues.

## Aller directement à une partie de contenu {/* #jump-to-a-content-part */}

Chaque partie de contenu peut porter une ancre. Les liens vers un paragraphe précis fonctionnent alors aussi depuis d'autres pages.

1. Ouvrez l'article et modifiez la partie de contenu.
2. Cochez **Ancre** dans les paramètres de la partie de contenu et enregistrez.
3. La partie de contenu rend maintenant un élément d'ancre avec l'id `cpid<ID>`, par exemple `cpid123`. La liste des parties de contenu affiche la cible d'ancre correspondante dans son infobulle.

Liez-y l'alias de la page suivi de l'ancre :

```text
about.html#cpid123
blog/my-post.html#cpid42
```

:::tip
Les noms d'ancre sont en minuscules (`cpid123`, pas `CPID123`). Survolez le lien d'ancre pour vérifier l'ID exact.
:::

## Paginer les parties de contenu {/* #paginate-content-parts */}

Les longs articles peuvent répartir leurs parties de contenu sur plusieurs pages.

1. Ouvrez les paramètres de l'article et cochez **Paginer les parties de contenu**.
2. Ajoutez les balises de pagination à votre modèle de résumé d'article (le repli du jeu de modèles actif, un modèle de résumé personnalisé ou une variante de pagination). Version minimale :

```html
[CP_PAGINATE]<nav class="pagination">
  [CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="prev">Previous</a>[/CP_PAGINATE_PREV]
  <ul>{CP_PAGINATE}</ul>
  [CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="next">Next</a>[/CP_PAGINATE_NEXT]
</nav>[/CP_PAGINATE]
```

La section externe `[CP_PAGINATE]…[/CP_PAGINATE]` supprime toute la navigation lorsque l'article n'est pas paginé.

La liste complète des balises, y compris le menu de titres `[CP_PAGINATE_MENU]`, se trouve sur [Pagination des parties de contenu](../integrator/replacement-tags/06-cp-paginate.md).

## Regrouper des parties de contenu en onglets {/* #group-content-parts-as-tabs */}

La [partie de contenu Onglets](../editor/content-parts/35-tabs.md) rend plusieurs parties de contenu comme un bloc à onglets. Les jeux de modèles fournissent des variantes correspondantes :

- `bootstrap-5:pills.tmpl` sur les jeux Bootstrap
- `accordion.tmpl` sur Tailwind, UIkit, Bulma, Pico, Plain et Legacy

Sélectionnez la variante dans le champ de modèle de la partie de contenu. Pour les FAQ, le même choix existe avec `cards.tmpl` et `accordion.tmpl`.

## Placer des images et des fichiers du centre de fichiers dans le texte {/* #place-file-center-images-and-files-in-text */}

Les images et les téléchargements du centre de fichiers peuvent être intégrés dans les champs de texte et les modèles de parties de contenu par ID. Aucune saisie d'URL, et remplacer le fichier dans le centre de fichiers garde le lien fonctionnel.

```text
[img=123]
[img=123]Product photo[/img]
[download=45/]
[download=45]Price list (PDF)[/download]
```

L'ID est l'ID de fichier affiché dans le centre de fichiers. Le texte entre les balises devient le titre ou le libellé du lien. Les anciennes balises `[imgx …]` ne font pas partie de phpwcms 2.x.

## Redimensionner n'importe quelle image du centre de fichiers par URL {/* #resize-any-file-center-image-by-url */}

Le service d'images `img/cmsimage.php` rend à la demande une version redimensionnée, recadrée ou en niveaux de gris de toute image publique du centre de fichiers :

```text
/img/cmsimage.php/100x100x1x90/123.jpg
/img/cmsimage.php/640x480x0/123.png
/img/cmsimage.php/120x120x1x85xGS/123.jpg
```

Les segments sont largeur x hauteur x recadrage x qualité, plus le `GS` facultatif pour les niveaux de gris. Seuls les fichiers publiés pour le public sont servis. Avec les URL conviviales, le chemin peut aussi être écrit `/im/100x100x1x90/123.jpg`.

:::note
Les administrateurs peuvent limiter les tailles autorisées avec `cmsimage_settings`. Si une taille d'image ne renvoie aucune image, demandez quelles tailles sont autorisées. Voir [Conseils pour l'administrateur](administrator-tips.md#image-maintenance).
:::

## Créer une vraie page de démarrage {/* #create-a-real-start-page */}

La page de démarrage est le niveau **Home** de l'arborescence de structure. Son alias, son modèle et ses articles s'y modifient.

- Placez l'article de démarrage dans le niveau Home, ou laissez Home rediriger vers un autre niveau.
- Ne modifiez pas `include/config/conf.indexpage.inc.php`. Il reflète les paramètres de la page de démarrage et le backend le réécrit à chaque enregistrement.
- Un niveau peut rediriger vers un autre niveau dans ses paramètres ; la redirection s'applique à chaque visiteur.

## La recherche ne renvoie rien {/* #search-returns-nothing */}

La [partie de contenu Recherche](../editor/content-parts/20-search.md) ne recherche que dans les niveaux sélectionnés comme **Start level**.

- Aucun niveau de départ sélectionné signifie aucun résultat.
- Sur un site multilingue, donnez à chaque arborescence de langue sa propre page de recherche et sélectionnez la racine de cette arborescence comme niveau de départ.
- Chercher depuis une page qui ne contient pas de partie de contenu Search échoue ; liez le formulaire de recherche à la page qui l'héberge.

## Formulaires qui redirigent et e-mails avec un objet utile {/* #forms-that-redirect-and-mails-with-a-useful-subject */}

La [partie de contenu Formulaire](../editor/content-parts/25-form.md) gère les cas courants sans code :

- **En cas de réussite** et **En cas d’erreur** peuvent afficher un texte, du HTML ou rediriger vers une URL.
- La protection contre le spam est un type de champ : **Captcha code**, **Captcha image**, **Math spam protect** ou reCAPTCHA. Utilisez un champ de protection par formulaire.
- Le suivi de formulaire enregistre l'expéditeur, l'heure et la durée pour les contrôles anti-robots ; désactivez-le par formulaire lorsque vous ne l'utilisez pas.

Pour un objet d'e-mail construit à partir du titre de la page, ajoutez un champ caché dont la valeur est `[%GLOBAL_FORM_SUBJECT%]` et activez le script d'exemple fourni `email_subject.php` décrit sur [Recettes de scripts frontend](frontend-scripts.md).

## Contenu multilingue {/* #multilingual-content */}

- Donnez à chaque langue sa propre arborescence de structure ou utilisez le champ de langue des niveaux et des articles, puis liez les traductions dans l'onglet de langue. Voir [Langues](../editor/languages/01-languages.md).
- Les textes de modèle basculent avec les blocs `[LANG:de]…[/LANG:de]`. Les libellés répétés tels que les textes de bouton deviennent des jetons `@@Edit@@` et sont traduits dans **Design → Traductions de template**.
- Les visiteurs choisissent la langue du frontend avec `?lang=de` sur n'importe quelle URL ou via un menu de sélection de langue.

## Ce que vous avez appris {/* #what-you-learned */}

- Comment les ancres créent des liens profonds vers les parties de contenu.
- Comment paginer un article et choisir des variantes de modèle pour les onglets et les FAQ.
- Comment référencer les images et fichiers du centre de fichiers par ID et les redimensionner par URL.
- Où se trouvent les paramètres de la page de démarrage et de la recherche et comment sont gérés les formulaires et les langues.

## Étapes suivantes {/* #next-steps */}

- [Conseils pour l'administrateur](administrator-tips.md)
- [Conseils pour l'intégrateur](integrator-tips.md)
- [Parties de contenu](../editor/content-parts/index.md)
