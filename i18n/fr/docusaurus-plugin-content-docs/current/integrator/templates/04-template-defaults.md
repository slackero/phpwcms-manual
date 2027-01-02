---
title: Valeurs par défaut des modèles
description: Comprenez conf.template_default.inc.php, le tableau template_default, son ordre de chargement et de remplacement, ainsi que le tableau settings avec le balisage de formulaire et les groupes de champs personnalisés.
sidebar_position: 4
---

# Valeurs par défaut des modèles

`$template_default` est le tableau qui contrôle le balisage dont phpwcms enveloppe le contenu : titres, espacements, tableaux d'images, tableaux de navigation, fils d'Ariane, formats de date et paramètres qui activent le comportement des formulaires ou des parties de contenu. Il se trouve dans `include/config/conf.template_default.inc.php` et est initialisé depuis le fichier fourni `include/config/dist.conf.template_default.inc.php`.

## Les deux fichiers {/* #the-two-files */}

| Fichier | Rôle |
| --- | --- |
| `include/config/dist.conf.template_default.inc.php` | Modèle fourni. Documente chaque clé et sa valeur par défaut. Ne le modifiez jamais ; les mises à jour le remplacent |
| `include/config/conf.template_default.inc.php` | Copie d'installation créée par l'assistant d'installation à partir du modèle fourni. Survit aux mises à jour. Modifiez-le pour un changement à l'échelle du site |

Le fichier fourni commence par les valeurs par défaut du tableau de navigation simple et continue avec le balisage des articles, des images, des dates, des news, des articles apparentés et du RSS, pour finir par `$template_default['settings']` et `$template_default['tracking']`.

:::tip
Modifiez une valeur dans `conf.template_default.inc.php` uniquement lorsque le changement doit s'appliquer à chaque page du site. Le jeu de modèles actif se charge après ce fichier et remplace `classes`, `attributes`, `search_highlight` et `settings.form_field_markup` dans son propre `template_default.php`. Lorsque le jeu définit la clé que vous voulez modifier, utilisez plutôt un fichier de remplacement de modèle de mise en page ou de niveau.
:::

## Ordre de chargement {/* #load-order */}

phpwcms construit `$template_default` dans cet ordre ; les fichiers plus tardifs remplacent les valeurs antérieures :

1. Votre `conf.template_default.inc.php` (initialisé depuis `dist.conf.template_default.inc.php`). Lorsque ce fichier est absent, phpwcms revient au fichier fourni `dist.conf.template_default.inc.php`.
2. Les classes et attributs du cœur issus de `$phpwcms['default_template_classes']` et `$phpwcms['default_template_attributes']`, fusionnés avec tout `$template_default['classes']` et `$template_default['attributes']` que vous définissez. `data-gallery` vaut `gallery` par défaut.
3. Le jeu de modèles actif : `template/sets/<slug>/template_default.php`, puis `template/sets/<slug>/custom/template_default.php` lorsqu'il existe.
4. Le fichier **Paramètres** sélectionné dans le modèle de mise en page : `template/inc_settings/template_default/<file>`, avec repli sur le fichier de paramètres du jeu.
5. Le fichier **Paramètres** sélectionné sur le niveau de structure, résolu de la même manière.

Sources : `include/inc_front/content.func.inc.php:498-530`, `include/inc_lib/template_sets.inc.php:532-550`.

Les listes déroulantes **Paramètres** du modèle de mise en page et du niveau de structure ne listent que les fichiers `.php` de `template/inc_settings/template_default/` ; un fichier de remplacement doit utiliser l'extension `.php` pour apparaître là. La valeur stockée est le nom de fichier simple ; phpwcms supprime les barres obliques de la valeur avant de la résoudre. Un fichier introuvable est ignoré silencieusement.

:::warning
Un fichier de remplacement est du PHP simple inclus au moment du rendu. Il peut modifier n'importe quelle clé de `$template_default`, y compris des clés dont un autre modèle dépend. Gardez les fichiers de remplacement concentrés sur les clés dont la mise en page ou le niveau a besoin.
:::

## Clés de premier niveau {/* #top-level-keys */}

| Clé | Contrôle |
| --- | --- |
| `nav_row` | Navigation texte simple : balisage avant, après et entre, enveloppes de lien actif et au survol |
| `nav_table_simple_struct` | Navigation tableau simple : largeur, bordure, marge intérieure et espacement des cellules |
| `nav_table_struct` | Navigation tableau complète : balisage de tableau, cellule, ligne, survol et actif, images d'espacement, remplacements `array_struct` par niveau |
| `top_*` | Liste d'articles en haut : enveloppe d'entrée, titre, sous-titre, texte et balisage read-more, espacements, `top_count` |
| `list_*` | Entrées de liste dans les niveaux de structure : image de départ, balisage du titre |
| `article` | Rendu de l'article : enveloppes de titre, sous-titre et résumé, espacements, tête et sous-titre du contenu, classes de texte et de code, signes de lien et de puce, lien supérieur, cellules de fichier et de formulaire, balisage des tableaux d'image et de liste d'images et tailles par défaut |
| `article_order` | Ordre par défaut des articles dans un niveau : `0` manuel, `2` date de création, `4` date de début, plus `1` pour l'ordre décroissant |
| `article_paginate_navi`, `article_paginate_show` | Balisage de la pagination d'articles et emplacement d'affichage (`top`, `bottom`, `rt`) |
| `article_render_anchor` | `true` rend l'ancre `jumpID` de l'article |
| `breadcrumb_*` | Enveloppes d'espacement, active et sans lien pour les fils d'Ariane |
| `date`, `time` | Chaînes de langue et de format par défaut : `date` pour les dates longue, moyenne, courte et d'article, `time` pour les heures longue et courte |
| `imagegallery_default_*` | Nombre de colonnes, largeur, hauteur et espacement des galeries d'images |
| `news` | Enveloppes de liste de news, balisage de lien, paramètres de coupe du titre, format et langue de date, champ de tri (`cdate`, `udate`, `ldate`, `kdate`) |
| `related`, `rss` | Balisage des articles apparentés et icône RSS |
| `space_top`, `space_bottom`, `space_aftertop_text`, `space_between_list`, `space_between_sum` | Espaces réservés d'espacement entre les sections de page |
| `body` | Valeurs `id` et `class` de la balise `<body>` ; utile dans les fichiers de remplacement |
| `search_highlight` | Balisage de préfixe et de suffixe autour des correspondances de recherche ; par défaut `<mark class="highlight">` et `</mark>` |
| `classes`, `attributes` | Noms de classe et attributs fusionnés avec les valeurs par défaut du cœur |
| `settings` | Interrupteurs de comportement et groupes de champs personnalisés, voir ci-dessous |

Le fichier fourni `dist.conf.template_default.inc.php` commente chaque clé en ligne. Lisez ce fichier pour la valeur par défaut exacte d'une clé.

## Le tableau settings {/* #the-settings-array */}

`$template_default['settings']` contient des interrupteurs et des définitions répétées qui n'entrent pas dans les clés de balisage. Chaque clé est facultative ; le fichier fourni livre les valeurs par défaut indiquées ici.

### `force_article_list_mode` {/* #force_article_list_mode */}

Valeur par défaut `0`. Lorsqu'un niveau de structure contient exactement un article, phpwcms passe en mode détail d'article et affiche l'article directement. Définissez la valeur sur `1` pour conserver la vue de liste dans ce cas (`content.func.inc.php:710`).

### `form_field_markup` {/* #form_field_markup */}

Tableau vide par défaut. Définit le balisage par défaut des champs de formulaire pour toutes les parties de contenu de formulaire. Les clés sont des types d'éléments de formulaire plus des clés d'enveloppe de champ (`cnt23.func.inc.php:38-72`, `cnt23.article.inc.php:86-90`) :

| Clé | Balisage |
| --- | --- |
| `checkbox_bs`, `radio_bs` | Enveloppe et attributs pour les cases à cocher et boutons radio qui utilisent le balisage Bootstrap (valeurs de mise en page de formulaire B3/B4/B5) |
| `checkbox`, `radio` | Idem pour tout autre balisage |
| `input`, `textarea`, `select`, `list`, `upload`, `submit`, `reset` | `class` et `attributes` par défaut |
| `field_label`, `field_wrapper`, `field_error`, `field_success`, `field_group` | `class` par défaut pour le libellé de champ, l'enveloppe de champ, les enveloppes de message d'erreur et de réussite et l'enveloppe de groupe de champs ; les valeurs par défaut du cœur sont `form-label`, `form-field`, `form-error`, `form-success` et vide |
| `form` | `class` par défaut pour l'élément de formulaire |

Sous-clés de case à cocher et de bouton radio : `wrapper`, `wrapper_inline`, `wrapper_inline_replace` (booléen ; `true` permet à l'enveloppe en ligne de remplacer l'enveloppe normale au lieu de s'y ajouter), `input`, `input_attributes`, `label`, `label_inline`, `label_attributes` et `label_position` (`wrap` place l'entrée dans le libellé, `after` place le libellé après l'entrée). Les valeurs `*_attributes` sont insérées telles quelles, elles doivent donc provenir uniquement de la configuration du modèle. Une classe définie sur le champ individuel du formulaire l'emporte toujours sur la valeur par défaut ici.

```php
$template_default['settings']['form_field_markup'] = array(
    'checkbox_bs' => array(
        'wrapper' => 'form-check form-switch',
        'input_attributes' => 'role="switch"'
    ),
    'submit' => array('class' => 'btn btn-primary')
);
```

### `html5_player` {/* #html5_player */}

Par défaut, liste les tailles prédéfinies pour la partie de contenu **Flashplayer** (lecteur HTML5) : `426x240`, `640x360`, `854x480`, `1280x720`, `1920x1080`, `2560x1440`, `3840x2160` plus quatre préréglages 21:9 (`640x267`, `854x356`, `1280x533`, `1920x800`). Chaque entrée associe une clé `widthxheight` au libellé affiché dans l'éditeur. Ajoutez ou retirez des entrées sous `html5_player` → `sizes` pour changer la liste du sélecteur de taille de la partie de contenu. Lorsque `sizes` est vide, phpwcms revient à une liste intégrée qui contient encore des tailles obsolètes.

### Groupes de champs personnalisés {/* #custom-field-groups */}

Cinq clés enregistrent des champs de formulaire supplémentaires pour des types de parties de contenu. Elles partagent la syntaxe de définition de champs des parties de contenu personnalisées :

| Clé | Partie de contenu | Préfixe de balise |
| --- | --- | --- |
| `tabs_custom_fields` | Onglets | `TAB_` |
| `imagespecial_custom_fields` | Images spéciales | `IMGSPCL_` |
| `wysiwyg_custom_fields` | HTML WYSIWYG | `WYSIWYG_` |
| `customctp_custom_fields` | Custom CP, groupes de champs hérités basés sur des fichiers | `CUSTCTP_` |
| `imgdiv_custom_fields` | Images `<div>` | `IMGDIV_` |

Chaque clé contient une table de noms de groupe vers des définitions de groupe :

```php
$template_default['settings']['tabs_custom_fields']['fieldgroup1'] = array(
    'legend' => 'Field group name',
    'template' => 'default', // bind to a template name, or 'default'
    'fields' => array(
        'string1' => array(
            'legend' => 'Field 1',
            'type' => 'str',
            'render' => 'html',
            'maxlength' => 100,
            'placeholder' => '',
            'hr' => 0
        )
    )
);
```

Règles des groupes et des champs :

- `legend` est le libellé du groupe affiché dans le formulaire de la partie de contenu ; `template` lie le groupe à un nom de modèle de partie de contenu, et `default` est le groupe actif tant que la partie de contenu utilise le modèle par défaut (aucun modèle sélectionné).
- `fields` utilise la syntaxe de définition de champs des parties de contenu personnalisées, mais les moteurs de rendu hérités prennent en charge moins de types. Les onglets, par exemple, acceptent `str`, `textarea`, `option`, `select`, `int`, `float`, `bool` et `file` ; tout autre type revient à `str` (`cnt32.inc.php:122`). Les options prises en charge incluent `render` (`html`, `markdown`, `plain`, `wysiwyg`), `maxlength`, `rows`, `min`, `max`, `placeholder`, `default` (présélectionne les valeurs option, radio et case à cocher), `class` et `hr` (séparateur). Vérifiez le modèle de formulaire de la partie de contenu avant d'utiliser un type hors de cette liste.
- Pour `select` et `option`, définissez `values` comme un tableau `key => label`. La clé sélectionnée est rendue dans `{TAB_OPTIONNAME}` et chaque option a un bloc correspondant `[TAB_OPTIONNAME_OPTION1]…[/TAB_OPTIONNAME_OPTION1]`.
- Les balises de champ utilisent le préfixe de la partie de contenu, par exemple `[TAB_STRING1]{TAB_STRING1}[/TAB_STRING1]` pour un champ nommé `string1` dans un groupe d'onglets. Les exemples commentés de `dist.conf.template_default.inc.php` montrent les balises pour chaque partie de contenu.

:::note
Les parties de contenu personnalisées créées dans **Design → Custom Content Parts** n'ont plus besoin de `customctp_custom_fields`. La clé reste pour les installations qui utilisent encore des groupes de champs basés sur des fichiers ; `customctp_custom_fields` est le repli lorsqu'un Custom CP n'a pas de ligne de définition correspondante.
:::

### `tracking` {/* #tracking */}

Contient des motifs pour les codes de suivi Google Analytics, Google Tag Manager et Matomo. Le fichier fourni laisse chaque motif commenté et déconseille de les remplacer. Configurez le suivi via l'onglet **Tracking & Cookie Consent** du modèle de mise en page. Voir [Éditeur de modèles](../template-editor/01-template-editor.md).

## Exemples pratiques {/* #practical-examples */}

Changer la classe de body pour un seul modèle de mise en page : créez `template/inc_settings/template_default/theme-dark.php` :

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$template_default['body']['class'] = 'theme-dark';
```

Saisissez ensuite `theme-dark.php` dans le champ **Paramètres** du modèle de mise en page. Seules les pages qui utilisent ce modèle reçoivent la classe.

Changer la taille d'image par défaut pour chaque page, dans `include/config/conf.template_default.inc.php` (les jeux de modèles ne remplacent pas les valeurs par défaut d'image de `article`) :

```php
$template_default['article']['image_default_width']  = '640';
$template_default['article']['image_default_height'] = '480';
```

:::tip
Conservez une copie de `conf.template_default.inc.php` avec vos sauvegardes de modèles. Après une mise à jour, il reste intact, mais une restauration du site a besoin du fichier.
:::

## Voir aussi {/* #see-also */}

- [Système de modèles](01-template-system.md)
- [Mise en page](02-layout-templates.md)
- [Jeux de modèles](03-template-sets.md)
- [Éditeur de modèles](../template-editor/01-template-editor.md)
- [Configuration et environnement](../../getting-started/07-configuration.md)
- [Créer et concevoir des parties de contenu personnalisées](../../administrator/custom-content-parts/01-build-and-design.md)
