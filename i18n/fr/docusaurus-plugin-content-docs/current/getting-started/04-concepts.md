---
title: "Comment fonctionne phpwcms"
description: "Découvrez les éléments de base d'un site phpwcms : niveaux de structure, articles, parties de contenu, modèles, fichiers, langues et utilisateurs."
sidebar_position: 4
---

# Comment fonctionne phpwcms

Un site phpwcms est construit à partir de quelques éléments simples. Une fois que vous les connaissez, chaque page et chaque entrée de menu du backend devient compréhensible. Cette page explique ces éléments et la manière dont ils s'articulent.

## Les éléments de base {/* #the-building-blocks */}
| Élément | Ce que c'est | Où le modifier |
| ---- | ---------- | -------------------- |
| **Niveau de structure** | Une page ou une section de la navigation. Les niveaux forment une arborescence ; la page d'accueil est le niveau supérieur. | [Arborescence de structure](../editor/structure/01-structure-tree.md) |
| **Article** | Le contenu d'une page. Chaque article appartient à exactement un niveau de structure. Un niveau peut contenir plusieurs articles. | [Articles](../editor/articles/01-create-article.md) |
| **Partie de contenu** | Un bloc à l'intérieur d'un article : un texte avec image, un bloc de texte enrichi, une galerie, un formulaire, une liste de produits de la boutique, etc. Les articles empilent les parties de contenu de haut en bas. | [Parties de contenu](../editor/content-parts/index.md) |
| **Fichier** | Une image, un document ou tout autre téléversement. Les parties de contenu font référence aux fichiers du centre de fichiers. | [Fichiers et images](../editor/files-images/01-file-center.md) |
| **Modèle** | La mise en page de la page et le balisage des parties de contenu. Les modèles déterminent où les parties de contenu apparaissent sur la page. | [Modèles](../integrator/templates/01-template-system.md) |
| **Utilisateur et groupe d'utilisateurs** | Les comptes du backend et leurs permissions. Les groupes de permissions déterminent les menus et les actions visibles par un utilisateur. | [Utilisateurs et groupes d'utilisateurs](../administrator/users-usergroups/01-users-and-usergroups.md) |
| **Module** | Une fonctionnalité facultative telle que boutique, calendrier, newsletter, glossaire, bannières publicitaires ou statistiques. | [Modules](../editor/modules/01-shop.md) |

## Du niveau à la page {/* #from-level-to-page */}
1. Un visiteur ouvre une adresse web, par exemple l'adresse du niveau **Actualités**.
2. phpwcms recherche le niveau de structure et affiche ses articles. Les articles affichés et leur ordre dépendent des paramètres du niveau ou de l'[arborescence de structure](../editor/structure/01-structure-tree.md).
3. Pour un article, phpwcms rassemble les détails de l'article (titre, sous-titre, alias, dates, statut) et ses [parties de contenu](../editor/content-parts/index.md) dans l'ordre.
4. Une mise en page et un ensemble de modèles donnent son cadre à la page : en-tête, navigation, colonne principale, colonnes latérales et pied de page. La colonne principale affiche généralement les parties de contenu principales de l'article.
5. Les balises de remplacement et le balisage linguistique sont résolus, puis la page finale est envoyée au navigateur.

:::tip
Vous n'avez pas besoin de comprendre les modèles pour créer du contenu. En tant qu'éditeur, vous travaillez avec des niveaux de structure, des articles et des parties de contenu ; le modèle détermine l'apparence du résultat.
:::

## Rôles et backend {/* #roles-and-the-backend */}
Le menu du backend est le même pour tous les utilisateurs, mais ce que vous voyez dépend de votre groupe d'utilisateurs :

- Les **éditeurs** créent et modifient des niveaux de structure, des articles, des parties de contenu, des fichiers et des entrées de modules.
- Les **administrateurs** gèrent les utilisateurs, les groupes d'utilisateurs, le stockage des fichiers, le traitement des images, le SEO, les paramètres de cache, l'image de marque whitelabel, les mises à jour et les modules du backend.
- Les **intégrateurs** construisent et personnalisent les modèles, les mises en page, les balises de remplacement et les scripts frontend.

## Où aller ensuite {/* #where-next */}
- Suivez le parcours pratique : [Créer votre première page](05-first-page.md).
- Familiarisez-vous avec l'interface : [Visite du backend](03-backend-tour.md).
- Accédez directement à votre rôle : [Éditeur](../editor/index.md), [Administrateur](../administrator/index.md), [Intégrateur](../integrator/index.md).
