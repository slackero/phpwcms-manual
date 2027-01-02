---
title: Conseils pour l'intégrateur
description: "Recettes de modèles et de mise en page pour phpwcms 2.x : blocs de mise en page conditionnels, sections de modèle basées sur des fichiers, entrées d'en-tête, contrôle des meta, balises personnalisées, navigation et langues."
sidebar_position: 3
---

# Conseils pour l'intégrateur

Recettes pour les constructeurs de modèles : masquer les colonnes vides, déplacer le balisage de mise en page dans des fichiers, injecter du CSS et du JavaScript, contrôler les titres et les métadonnées, ajouter des balises personnalisées et construire une navigation multilingue.

## Afficher une colonne uniquement lorsqu'elle a du contenu {/* #show-a-column-only-when-it-has-content */}

Chaque bloc du modèle de mise en page est une section conditionnelle. Le contenu entre `[LEFT]` et `[/LEFT]` n'est rendu que lorsque le bloc left contient du contenu ; `[LEFT_ELSE]…[/LEFT_ELSE]` est rendu lorsqu'il est vide.

```html
<div class="container">
  [LEFT]<div class="row">
    <aside class="col-lg-3">{LEFT}</aside>
    <main class="col-lg-9">{CONTENT}</main>
  </div>[/LEFT]
  [LEFT_ELSE]<main class="col-12">{CONTENT}</main>[/LEFT_ELSE]
</div>
```

Cela fonctionne de la même manière pour `{HEADER}`, `{RIGHT}`, `{FOOTER}` et chaque bloc personnalisé : utilisez le nom de bloc en majuscules comme nom de balise et de section. Combinez-le avec `[IF_CAT:id,id]` ou `[LEVEL1_ID]` pour restreindre le balisage à des niveaux spécifiques.

Voir [Balises de mise en page](../integrator/layout-tags/01-layout-tags.md) pour la référence complète des blocs et sections.

## Blocs personnalisés et blocs imbriqués {/* #custom-blocks-and-nested-blocks */}

Un bloc personnalisé est défini par mise en page et rempli par les parties de contenu qui lui sont affectées.

1. Ajoutez le nom de bloc dans le champ de bloc personnalisé de la mise en page.
2. Utilisez `{BLOCKNAME}` dans la section du modèle de mise en page pour ce bloc.
3. Dans chaque partie de contenu, choisissez le bloc dans le champ **Montrer**.

Les parties de contenu affectées à un bloc personnalisé ne sont rendues que dans une mise en page qui définit le bloc. Un nom de bloc absent de la mise en page n'affiche donc aucune sortie et n'apparaît pas dans la liste d'affichage de la partie de contenu.

Pour les blocs repliables tels que les FAQ ou les accordéons, préférez les parties de contenu [FAQ](../editor/content-parts/33-faq.md) ou [Onglets](../editor/content-parts/35-tabs.md) avec leurs variantes de jeu de modèles. Elles utilisent des éléments `<details>` natifs ou le JavaScript propre au framework et ne nécessitent ni MooTools ni scripts personnalisés.

## Conserver le balisage de mise en page dans des fichiers {/* #keep-layout-markup-in-files */}

Les blocs du modèle de mise en page peuvent charger leur contenu depuis des fichiers au lieu de la base de données. Cela facilite la gestion de version des grandes mises en page.

1. Placez le balisage dans un fichier sous `template/inc_cntpart/template-sections/<section>/`, par exemple `template/inc_cntpart/template-sections/main/default.html`.
2. Ouvrez **Design → Gabarits** et modifiez le modèle de mise en page.
3. Sélectionnez le fichier dans le sélecteur de fichier à côté de la zone de texte du bloc, par exemple **Principal**.
4. Enregistrez le modèle.

Les sections disponibles sont `head`, `header`, `main`, `footer`, `left`, `right` et `error`. Les fichiers du `template-sections/` du jeu de modèles actif sont résolus comme repli ; les fichiers du site l'emportent. Un bloc avec un fichier sélectionné ignore le texte du champ de base de données, laissez donc la zone de texte vide pour éviter toute confusion.

## Sections de modèle et marqueurs de commentaire {/* #template-sections-and-comment-markers */}

Outre les sections entre crochets, phpwcms comprend les marqueurs de commentaire HTML pour les plages de modèle :

```html
<!--NO_PRINT_START//-->
<p>This is visible on the website but omitted in print and PDF output.</p>
<!--NO_PRINT_END//-->

<!--IF_LIST_MODE_START//-->
<p>Only shown when the level lists articles.</p>
<!--IF_LIST_MODE_END//-->

<!--SEARCH_HIGHLIGHT_START//-->
<p>Shown only when search terms are highlighted.</p>
<!--SEARCH_HIGHLIGHT_END//-->
```

La sortie d'impression bascule vers `print_layout.css` ; le modèle de mise en page d'impression est celui qui porte l'indicateur print. Les sections `[LOGGED_IN]…[/LOGGED_IN]` et `[LOGGED_OUT]…[/LOGGED_OUT]` affichent du contenu selon l'état de connexion du frontend.

Préférez les formes entre crochets `[NO_PRINT]`, `[IF_LIST_MODE]`, `[ELSE_LIST_MODE]` lorsqu'elles existent ; la forme commentaire importe surtout lorsque le marqueur doit survivre à un éditeur HTML.

## Ajouter du CSS et du JavaScript depuis le modèle {/* #add-css-and-javascript-from-the-template */}

Les commentaires d'en-tête placent fichiers et extraits dans l'en-tête de la page :

```html
<!-- CSS: my-styles.css -->
<!-- CSS: {TEMPLATE}inc_css/specific/my-styles.css -->
<!-- JS: fancybox -->
<!-- JS: {TEMPLATE}inc_js/my-script.js -->
<!-- JS: ready myInit(); -->
```

- Un nom `.css` nu se résout sous `template/inc_css/`.
- Les chemins avec `{TEMPLATE}` ou un chemin relatif à la racine sont émis tels quels.
- Toute autre valeur JS sans extension de fichier est traitée comme un nom de plugin de `template/lib/jquery/plugin/`.
- Le JS en ligne contenant `;`, `//` ou `/*` est émis une fois ; préfixez-le avec `ready`, `domready` ou `onload` pour l'envelopper dans un gestionnaire DOM-ready.
- Les URL distantes sont autorisées avec un hachage d'intégrité facultatif `|sha384-…`.

La [référence des balises de mise en page](../integrator/layout-tags/01-layout-tags.md#comments-head-injection-and-language-blocks) en liste les détails.

## Métadonnées et titres de page {/* #meta-data-and-page-titles */}

phpwcms construit automatiquement le titre, la description, les mots-clés, l'URL canonique, Open Graph et les balises Twitter Card.

- Remplissez les champs de titre, de description et de mots-clés sur les niveaux de structure et les articles. Les valeurs de l'article remplacent celles du niveau.
- Retirez les balises `<title>`, `description` ou `keywords` codées en dur du champ **Entête html** du modèle de mise en page. Les balises automatiques ne sont ajoutées que lorsque le modèle ne les définit pas déjà.
- Remplacez ou ajoutez des balises meta depuis un script de rendu avec `set_meta()` :

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

set_meta('robots', 'noindex,follow');
set_meta('description', 'Custom description for this page');
set_meta('Content-Language', 'en', true); // http-equiv
```

Pour changer le format du titre, activez l'exemple fourni `customPageTitle.php` : il compose le titre à partir du nom de niveau, du titre de mise en page et du titre d'article.

Détails : [Paramètres SEO](../administrator/seo-settings/01-seo-settings.md) et [Balises meta et d'en-tête](../integrator/replacement-tags/07-meta.md).

## Classe de body par article issue des mots-clés {/* #per-article-body-class-from-keywords */}

Les articles peuvent ajouter une classe CSS à l'élément `<body>` en stockant un jeton `*CSS-…*` dans les mots-clés de l'article. phpwcms retire automatiquement le jeton des mots-clés meta générés.

1. Placez `*CSS-dark*` dans le champ de mots-clés de l'article.
2. Activez ce script de rendu dans `template/inc_script/frontend_render/` :

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

if (!empty($content['all_keywords']) && str_contains($content['all_keywords'], '*CSS-dark*')) {
    $template_default['body']['class'] = 'theme-dark';
}
```

La balise body lit alors `<body class="theme-dark">`. Pour ajouter aussi l'ID de niveau, activez le script d'initialisation fourni `inject_body_id.php` : il remplit `$content['body_id']` avec l'ID de structure de premier niveau, et la balise body l'ajoute à l'id et à l'attribut class lorsqu'ils sont définis. Terminez la valeur de classe par un espace dans ce cas, par exemple `'theme-dark level-'`, pour obtenir `<body class="theme-dark level-2">`. Pour un style de section pur, `inject_body_id.php` seul est plus simple — il définit l'ID de niveau comme id de body.

## Balises de remplacement personnalisées {/* #custom-replacement-tags */}

Un script de rendu remplace ses propres espaces réservés. La méthode fiable est un remplacement direct sur la page terminée :

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$content['all'] = str_replace(
    '{MY_TAG}',
    html_specialchars('My value'),
    $content['all']
);
```

Enregistrer les balises dans `$content['globalRT']` fonctionne aussi, mais uniquement lorsque `parse_html_mode` est défini sur `after` ou `before+after`. Avec la valeur par défaut `before`, la passe de remplacement s'exécute avant les scripts de rendu et la balise reste dans la page. Voir [Scripts frontend](../integrator/frontend-scripts/01-frontend-scripts.md).

## Navigation commençant au niveau courant {/* #navigation-starting-at-the-current-level */}

Les ID de niveau codés en dur dans `{NAV_LIST_UL:F,5,…}` cassent lorsque l'arborescence change. Protégez plutôt la balise avec la balise de niveau :

```html
[LEVEL1_ID]{NAV_LIST_UL:F,{LEVEL1_ID},,act_path,active}[/LEVEL1_ID]
```

La navigation commence alors au premier niveau du chemin courant, ce qui fonctionne pour chaque section de premier niveau. Les deux paramètres finaux ajoutent les classes de chemin actif et actif aux éléments de liste. La liste complète des paramètres se trouve sur [NAV_LIST_UL](../integrator/replacement-tags/02-nav-list-ul.md).

N'activez pas les balises obsolètes pour faire fonctionner d'anciennes balises de navigation comme `{NAV_TABLE_COLUMN}`. Remplacez-les par `{NAV_LIST_UL}` plus du CSS.

## Modèles multilingues et domaines multiples {/* #multilingual-templates-and-multiple-domains */}

- Donnez à chaque arborescence de langue son propre niveau et sélectionnez la langue des niveaux et des articles. Les blocs `[LANG:de]…[/LANG:de]` dans les modèles n'affichent le texte que pour cette langue du frontend.
- Les jetons `@@Text@@` se résolvent via **Design → Traductions de template** ; voir [Langues](../editor/languages/01-languages.md).
- La langue d'un niveau définit automatiquement l'attribut `lang` de la page.
- La langue du frontend est choisie par `?lang=de`, la langue du contenu, la session, un cookie ou la langue du navigateur.
- Pour des redirections basées sur le navigateur ou le domaine, activez les exemples fournis `lang.init.php`, `lang_redirect.php` et `domaincheck.php`. Ils associent des domaines ou des ID de premier niveau à des URL d'accueil de langue et utilisent des redirections 301. Voir [Rediriger les visiteurs vers leur langue](../editor/languages/01-languages.md#redirect-visitors-to-their-language).
- Lorsqu'une installation sert plusieurs domaines, listez-les dans `$phpwcms['trusted_hosts']` pour que les liens générés utilisent l'hôte canonique.

## Balisage spécifique à l'appareil {/* #device-specific-markup */}

Avec `$phpwcms['render_device'] = 1;`, les modèles peuvent contenir des conditions d'appareil :

```html
<!--if:mobile--><p>Compact mobile teaser</p><!--/if-->
<!--!if:mobile--><p>Full teaser for desktops</p><!--/!if-->
```

Combinez cela avec les jeux de modèles responsives au lieu de construire un site mobile séparé.

## Ce que vous avez appris {/* #what-you-learned */}

- Comment les sections de bloc conditionnelles masquent les colonnes vides et restreignent le balisage.
- Comment fonctionnent les sections de modèle basées sur des fichiers, les marqueurs de commentaire et les commentaires d'en-tête.
- Comment contrôler les métadonnées, les balises personnalisées et les classes de body depuis un script de rendu.
- Comment construire une navigation relative au niveau et des modèles multilingues.

## Étapes suivantes {/* #next-steps */}

- [Recettes de scripts frontend](frontend-scripts.md)
- [Système de modèles](../integrator/templates/01-template-system.md)
- [Balises de remplacement](../integrator/replacement-tags/01-overview.md)
