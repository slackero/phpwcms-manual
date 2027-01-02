---
title: Balises de mise en page
description: Référence des balises de modèle de mise en page, sections, paramètres et exemples pratiques pour l'en-tête, le principal, la gauche, la droite, le pied de page, la navigation, les dates et la sélection de contenu.
sidebar_position: 1
---

# Balises de mise en page

Les balises de mise en page sont des espaces réservés dans les textes de bloc du modèle de mise en page et dans le balisage de la page. Une balise insère une valeur ou enveloppe une section conditionnelle.

Il existe deux notations : `{TAG}` insère une valeur, éventuellement avec des paramètres comme `{TAG:parameter}`. `[TAG]…[/TAG]` conserve son contenu lorsque la valeur existe, et `[TAG_ELSE]…[/TAG_ELSE]` s'affiche lorsque la valeur est vide.

Les balises fonctionnent aussi bien dans les blocs du modèle de mise en page que dans les modèles de parties de contenu. La plupart des balises tiennent compte de la casse et doivent être écrites en majuscules ; seuls quelques gestionnaires acceptent les majuscules et minuscules mêlées, comme `{URL:…}`.

## Blocs de contenu {/* #content-blocks */}
| Balise | Description |
| --- | --- |
| `{CONTENT}` | Pile d'articles rendue, en mode liste ou en mode détail d'article |
| `{HEADER}` | Parties de contenu affectées au bloc header |
| `{LEFT}` | Parties de contenu affectées au bloc left |
| `{RIGHT}` | Parties de contenu affectées au bloc right |
| `{FOOTER}` | Parties de contenu affectées au bloc footer |
| `{<CUSTOMBLOCK>}` | Parties de contenu affectées à un bloc personnalisé, en utilisant le nom du bloc en majuscules |

Chaque bloc comprend aussi `[BLOCK]…[/BLOCK]` et `[BLOCK_ELSE]…[/BLOCK_ELSE]` pour les blocs vides ou remplis. Lorsqu'un texte de bloc est vide, les parties de contenu brutes s'insèrent dans la cellule de mise en page. Des balises telles que `{CONTENT_LEFT}` ou `{CONTENT_TOP}` n'existent pas.

```html
<header>{HEADER}</header>
<main>{CONTENT}</main>
<footer>{FOOTER}</footer>
```

## Contexte de la page {/* #page-context */}
| Balise | Description |
| --- | --- |
| `{CURRENT_ARTICLEID}`, `{CURRENT_CATEGORYID}` | ID de l'article courant (`0` en mode liste) et ID du niveau de structure courant |
| `{LEVEL<n>_ID}` | ID du niveau de structure à la profondeur `<n>` du fil d'Ariane ; la profondeur `0` est la racine ; `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` conserve le contenu lorsque le niveau existe |
| `[IF_CAT:id,id,…]…[/IF_CAT]`, `{IF_CAT_ID}` | Conserve le contenu lorsque le niveau courant correspond à l'un des ID ; la balise contient l'ID correspondant |
| `[IF_NOTCAT:id,id,…]…[/IF_NOTCAT]`, `{IF_NOTCAT_ID}` | Conserve le contenu lorsque le niveau courant ne correspond à aucun des ID ; la balise contient l'ID correspondant |

## Chemins du site {/* #site-paths */}
| Balise | Description |
| --- | --- |
| `{SITE}` | URL absolue du site incluant le dossier d'installation. `{PHPWCMS_URL}` est un alias uniquement dans les contextes `replaceGlobalRT()` tels que la newsletter et l'e-mail de vérification. |
| `{TEMPLATE}` | Chemin relatif du répertoire des modèles. `{PHPWCMS_TEMPLATE}` est un alias uniquement dans les contextes `replaceGlobalRT()` tels que la newsletter et l'e-mail de vérification. |
| `{SITE_URL}` | Nom d'hôte dans les contextes d'e-mail et de système |
| `{LAZY_LOADING}` | `loading="lazy"`, `loading="eager"` ou `loading="auto"` avec `decoding="async"` ; vide uniquement lorsque le paramètre est invalide ou vide |
| `{PHPWCMS_RESIZE_IMAGE}` | Chemin du redimensionneur d'images, ou `im` lorsque la réécriture d'URL est activée |

## Navigation et structure {/* #navigation-and-structure */}
| Balise | Description |
| --- | --- |
| `{NAV_LIST_UL:…}` | Navigation principale en liste ; accepte les paramètres `NAV_LIST_UL` |
| `{BREADCRUMB}` | Chemin du fil d'Ariane issu de l'arborescence des niveaux |
| `{BREADCRUMB:<depth>}` | Fil d'Ariane limité à la profondeur donnée |
| `{BREADCRUMB:<depth>,<flag>}` | Fil d'Ariane avec `<flag>` `1` affichant la page courante en texte brut |
| `[PRINT]…[/PRINT]` | Lien vers la vue d'impression de la page courante |
| `[PRINT_PDF]…[/PRINT_PDF]` | Lien vers la vue PDF lorsque la sortie PDF est activée |
| `{SOCIAL_SHARE}` | Liens de partage social |
| `{SOCIAL_SHARE:options}` | Liens de partage social avec options |
| `{RSSIMG}` | Icône RSS par défaut |

## Dates et informations d'article {/* #dates-and-article-information */}
| Balise | Description |
| --- | --- |
| `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}` | Date courante dans les formats configurés |
| `{DATE_ARTICLE}` | Date de l'article au format court |
| `{TIME_LONG}`, `{TIME_SHORT}` | Heure courante |
| `{TIME_ARTICLE}` | Heure de l'article |
| `{DATE:<format>}` | Date courante dans n'importe quel format de date PHP |
| `{NOW:<format>}` | Date courante ; accepte `set=<timestamp>` en minuscules |
| `{LIVEDATE:<format>}` | Date de début de l'article |
| `{KILLDATE:<format>}` | Date de fin de l'article |
| `{AUTHOR}` | Nom de l'auteur de l'article ou repli du niveau |
| `{CATEGORY}` | Nom du niveau courant |

Dans les modèles de page, les balises de date acceptent un suffixe `set=<timestamp>` en minuscules, par exemple `{DATE:d.m.Y set=1700000000}`. La forme majuscule `SET:<timestamp>` n'est traitée que par `replaceGlobalRT()` pour `{DATE:…}` et `{GMDATE:…}` dans les contextes d'e-mail.

## Sélection de contenu {/* #content-selection */}
| Balise | Description |
| --- | --- |
| `{SHOW_CONTENT:MODE,parameter}` | Extrait des articles ou des parties de contenu dans n'importe quel bloc |
| `{RELATED:<count>}` | Articles partageant des mots-clés avec l'article courant |
| `{RELATED:<count>:<opts>}` | Articles apparentés avec options |
| `{NEW:<count>[:<category-id>]}` | Articles les plus récents ; l'ID de catégorie de niveau de structure facultatif limite la liste |
| `{KEYWORD:<keywords>}` | Transforme une liste de mots-clés en liens vers les articles correspondants |
| `{URL:<url>}` | Inclut le corps d'une page HTML externe. Désactivé sauf si `enable_url_rptag = true`. Mettez en cache avec un espace : `{URL:<url> CACHE=<seconds>}`. |
| `{BROWSE:UP:<text>}` | Lien vers le niveau parent ; `{BROWSE:NEXT:<text>:<catdown>}` et `{BROWSE:PREV:<text>:<catup>}` pointent vers l'article suivant et précédent ; l'indicateur `0` ou `1` contrôle la descente dans les sous-niveaux |

Les modes `SHOW_CONTENT` incluent `AS`, des variantes de tri telles que `ASL`, `AST`, `ASC` et `ASR` (aléatoire), un `D` facultatif sur les variantes de tri pour l'ordre décroissant, `CP` pour les ID de parties de contenu, `CPS`, `CPC`, `CPAD`, `CPAS` et `CPASD`. Ajoutez des options séparées par une barre verticale au mode `AS` : `{SHOW_CONTENT:AS|5,new}` limite le nombre, et `{SHOW_CONTENT:AS|5|template.tmpl,…}` sélectionne aussi un modèle de liste.

```text
{SHOW_CONTENT:CP,12,15}
{NEW:5}
{RELATED:3}
```

## Marqueurs de formulaire de recherche {/* #search-form-markers */}
Les formulaires de recherche construits à la main utilisent `###search_input_field###`, `###search_input_value###` et `###search_input_action:<article-id>###`. Le dernier marqueur pointe le formulaire vers l'article de recherche.

## Sections d'impression {/* #print-sections */}
| Section ou balise | Description |
| --- | --- |
| `{CURRENT_URL}` | URL de la page courante dans la sortie d'impression et PDF |
| `[NO_PRINT]…[/NO_PRINT]` | Supprimé dans la sortie d'impression et PDF |
| `[PDF_SETTINGS]…[/PDF_SETTINGS]` | Options INI pour la sortie PDF : `PDF_file_prefix`, `PDF_font_size`, `PDF_page_format`, `PDF_orientation` |

Les vues d'impression et PDF utilisent le `print.tmpl` ou le `pdf.tmpl` du jeu actif.

## État de connexion {/* #login-state */}
`[LOGGED_IN]…[/LOGGED_IN]` s'affiche pour les utilisateurs connectés du frontend, `[LOGGED_OUT]…[/LOGGED_OUT]` pour les visiteurs anonymes. Il n'existe pas de balises de mise en page `{LOGIN_*}` ; le formulaire de connexion est une partie de contenu.

## Mode liste, pagination et erreurs {/* #list-mode-pagination-and-errors */}
| Section ou balise | Description |
| --- | --- |
| `[IF_LIST_MODE]…[/IF_LIST_MODE]` | Contenu lorsque le niveau rend une liste d'articles ; `[ELSE_LIST_MODE]…[/ELSE_LIST_MODE]` s'affiche en mode détail d'article |
| `[404]…[/404]` | Contenu du bloc d'erreur lorsqu'un 404 a été détecté ; `[404_ELSE]…[/404_ELSE]` s'affiche lorsqu'aucun contenu n'est rendu |
| `{CP_PAGINATE}` | Numéros de page de la pagination de partie de contenu |
| `[CP_PAGINATE_PREV]`, `[CP_PAGINATE_NEXT]` | URL de la page précédente et de la page suivante |
| `[CP_PAGINATE_MENU]` | Menu de titres des parties de contenu paginées |
| `[CP_PAGINATE]…[/CP_PAGINATE]` | Enveloppe la liste de pagination |

## Commentaires, injection dans l'en-tête et blocs de langue {/* #comments-head-injection-and-language-blocks */}
`[comment]…[/comment]` supprime son contenu au chargement du modèle. Utilisez-le pour des notes de modèle.

Les commentaires d'injection dans l'en-tête placent des scripts et des feuilles de style dans l'en-tête de la page :

```html
<!-- JS: fancybox -->
<!-- JS: ready myInit(); -->
<!-- CSS: my-extension.css -->
<!-- CSS: body{margin:0} -->
```

Un chemin `.js` ou `.css` est émis tel quel. Utilisez `{TEMPLATE}` ou un chemin relatif à la racine pour les fichiers de script et de feuille de style ; un nom `.css` nu se résout sous `template/inc_css/`. Une valeur JS qui contient `;`, `//` ou `/*` est traitée comme du code en ligne et émis une fois par code unique ; préfixez-la avec `ready`, `domready` ou `onload` (suivi d'un espace ou de `:`) pour la fusionner dans le bloc DOM-ready. Toute autre valeur JS est traitée comme un nom de plugin de `template/lib/jquery/plugin/`. Un CSS sans l'extension `.css` devient un bloc de style en ligne.

Avec l'analyse de langue du frontend activée, `[LANG:de]…[/LANG:de]` et la syntaxe héritée `[de]…[/de]` conservent le contenu pour la langue active du frontend. Le jeton `@@Text@@` se résout via les tables de traduction lorsque l'analyse des jetons de traduction est activée.

## Balises obsolètes {/* #deprecated-tags */}
Des balises telles que `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_TABLE_SIMPLE}`, `{RANDOM}` et `{GT:…}` ne s'affichent que lorsque la prise en charge des balises obsolètes est activée.

## Voir aussi {/* #see-also */}
- [Balises de remplacement](../replacement-tags/01-overview.md)
- [Système de modèles](../templates/01-template-system.md)
- [Éditeur de modèles](../template-editor/01-template-editor.md)
- [Mise en page](../templates/02-layout-templates.md)
