---
title: Scripts frontend
description: Exécutez votre propre PHP à chaque rendu de page avec les scripts d'initialisation du frontend, les scripts de rendu du frontend et les déclencheurs de parties de contenu.
sidebar_position: 1
---

# Scripts frontend

Les scripts frontend vous permettent d'exécuter votre propre PHP à chaque rendu de page du frontend sans modifier les fichiers du cœur. Deux répertoires de hooks couvrent le cycle de vie de la page : les scripts d'initialisation s'exécutent tôt et les scripts de rendu s'exécutent vers la fin.

## Répertoires de scripts {/* #script-directories */}
| Répertoire | Exécution | Porte de configuration |
| --- | --- | --- |
| `template/inc_script/frontend_init/` | Après le chargement du modèle et de la mise en page, avant le rendu de l'article | `allow_ext_init`, activé par défaut |
| `template/inc_script/frontend_render/` | Après la cascade de remplacement, avant la passe finale de rendu de l'appareil | `allow_ext_render`, activé par défaut |

Placez vos fichiers de script directement dans l'un des deux répertoires. Les deux répertoires contiennent un fichier `.htaccess` qui bloque l'accès HTTP direct.

Les exemples fournis se trouvent dans le sous-répertoire `disabled/`. Déplacez un fichier d'exemple d'un niveau vers le haut pour l'activer.

## Ordre d'exécution {/* #execution-order */}
1. phpwcms charge la configuration, le modèle et la mise en page.
2. Les scripts de `template/inc_script/frontend_init/` se chargent.
3. Les modules actifs ajoutent leurs scripts d'initialisation de module.
4. L'article et ses parties de contenu sont rendus.
5. La cascade des balises de remplacement traite la page.
6. Les scripts de `template/inc_script/frontend_render/` se chargent.
7. Les modules actifs ajoutent leurs scripts de rendu de module.
8. La passe finale de rendu de l'appareil s'exécute.

Les fichiers se chargent une fois par requête par ordre alphabétique du nom de fichier. Les sous-répertoires sont ignorés. Seuls les fichiers avec l'extension `.php` se chargent. Les autres fichiers du répertoire restent disponibles comme données.

## Scripts d'initialisation {/* #init-scripts */}
Les scripts d'initialisation s'exécutent avant l'existence de tout balisage de page. Le contexte de la page est prêt : configuration, données de structure, niveaux de fil d'Ariane, paramètres de modèle, mise en page et valeurs par défaut des modèles.

Utilisations typiques :

- Rediriger un visiteur selon le niveau de structure ou le domaine.
- Gérer la sélection de langue du frontend et les redirections.
- Définir l'ID du body à partir du premier niveau de structure.
- Préparer le contexte utilisateur du frontend pour la partie de contenu de connexion.
- Enregistrer des callbacks de déclencheur de partie de contenu.

Les exemples fournis incluent un script de redirection de langue, un script de vérification de domaine, un script d'injection d'ID de body et le script d'initialisation de la connexion frontend.

## Scripts de rendu {/* #render-scripts */}
Les scripts de rendu reçoivent le balisage de page presque terminé dans l'entrée de contenu `all` et le modifient sur place. Ils reçoivent aussi le contenu rendu, la configuration, les paramètres de modèle, la mise en page et les valeurs par défaut des modèles.

Utilisations typiques :

- Remplacer des espaces réservés personnalisés `{MYTAG}` dans le balisage de la page.
- Réécrire des liens ou des shortcodes après le rendu de toutes les parties de contenu.
- Ajouter du balisage généré à la page.
- Enregistrer des balises de remplacement personnalisées pour une passe d'analyse ultérieure (nécessite `parse_html_mode` défini sur `after` ou `before+after`).
- Ajouter des scripts ou des styles à l'en-tête de la page.

Les scripts de rendu s'exécutent avant la passe finale de l'appareil et avant l'insertion des méta et d'OpenGraph. Le balisage qu'ils écrivent passe encore par les étapes d'analyse restantes.

## Balises de remplacement personnalisées dans les scripts de rendu {/* #custom-replacement-tags-in-render-scripts */}
Un script de rendu peut enregistrer des balises de remplacement globales personnalisées dans l'entrée de contenu `globalRT`. phpwcms remplace ces balises dans la passe `html_parser()` qui traite aussi `globalRT`. Avec la valeur par défaut `before` de `parse_html_mode`, cette passe s'exécute avant les scripts de rendu, les balises enregistrées par un script de rendu ne sont donc pas remplacées. Définissez `parse_html_mode` sur `after` ou `before+after` pour exécuter la passe après les scripts de rendu, ou remplacez les espaces réservés directement dans `$content['all']`.

## Déclencheurs de parties de contenu {/* #content-part-triggers */}
Les scripts d'initialisation et de rendu peuvent enregistrer un callback de déclencheur de partie de contenu avec la fonction d'enregistrement des déclencheurs. phpwcms appelle chaque callback enregistré pour chaque partie de contenu rendue et transmet le balisage de la partie de contenu et son enregistrement de base de données.

Utilisez un déclencheur de partie de contenu lorsqu'un espace réservé a besoin de valeurs de l'enregistrement de la partie de contenu, telles qu'une date de création ou une valeur de champ personnalisé. Le module glossary utilise un script de rendu pour remplacer les shortcodes de glossaire par un balisage d'abréviation.

## Scripts de module {/* #module-scripts */}
Les modules enregistrent des scripts de hook dans leur fichier module par défaut. phpwcms collecte les scripts de tous les modules actifs et les inclut juste après les scripts du répertoire des modèles.

| Indicateur | Script de module |
| --- | --- |
| `$_module_fe_init` | `include/inc_module/<module>/frontend.init.php` |
| `$_module_fe_render` | `include/inc_module/<module>/frontend.render.php` |

Les scripts de rendu de module suivent les mêmes règles et utilisent les mêmes globales que les scripts de `template/inc_script/frontend_render/`.

## Données disponibles {/* #available-data */}
| Variable | Disponible dans | Utilisation typique |
| --- | --- | --- |
| `$phpwcms` | Les deux | Valeurs de configuration et données de user agent |
| `$content` | Les deux | Données de structure, contenu principal, articles, blocs de contenu |
| `$content['all']` | Rendu uniquement | Balisage complet de la page |
| `$content['globalRT']` | Rendu uniquement | Balises de remplacement personnalisées, remplacées uniquement lorsque `parse_html_mode` inclut `after` |
| `$template_default` | Les deux | Tableaux de classes, d'attributs et de paramètres |
| `$block` | Les deux | Paramètres du modèle de mise en page et entrées d'en-tête personnalisées |
| `$pagelayout` | Les deux | Valeurs de mise en page |

Les aides de construction d'en-tête fonctionnent dans les deux couches : balises meta, JavaScript en ligne, scripts DOM-ready, initialisation de bibliothèques et entrées directes dans le tableau d'en-tête personnalisé. Les entrées d'en-tête personnalisées dont la clé commence par `head_` restent dans l'en-tête de la page même lorsque les scripts passent dans le body.

## Sécurité {/* #security */}
1. Chaque script doit vérifier que `PHPWCMS_ROOT` est défini en haut et s'arrêter sinon.
2. Traitez les deux répertoires comme du code déployé, pas comme du stockage de médias. Les scripts s'exécutent avec tous les droits de la requête et peuvent lire des sessions ou rediriger des réponses.
3. Désactivez une couche en définissant sa porte de configuration sur `0`.

Les deux couches sont désactivées lorsque leur porte est désactivée. Une installation publique durcie peut fonctionner sans elles.

## Quand utiliser des scripts frontend {/* #when-to-use-frontend-scripts */}
| Besoin | À utiliser |
| --- | --- |
| Rediriger ou définir le contexte avant le rendu | `frontend_init` |
| Modifier le balisage final de la page | `frontend_render` |
| Ajouter une balise de remplacement globale | `frontend_render` avec `globalRT` (nécessite `parse_html_mode` `after` ou `before+after`) |
| Ajouter des valeurs de partie de contenu issues de l'enregistrement de base de données | Déclencheur de partie de contenu |
| Étendre le comportement pour un module | Script d'initialisation ou de rendu de module |

Utilisez d'abord un modèle de partie de contenu ou une balise de mise en page. Ajoutez un script frontend uniquement lorsque le système de modèles ne peut pas exprimer la modification.

## Pages liées {/* #related-pages */}
- [Balises de mise en page](../layout-tags/01-layout-tags.md)
- [Système de modèles](../templates/01-template-system.md)
