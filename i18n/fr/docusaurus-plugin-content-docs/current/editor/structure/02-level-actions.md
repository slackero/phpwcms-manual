---
title: Actions de niveau
description: Ajoutez, copiez, déplacez et modifiez des niveaux de structure avec le menu Actions et le formulaire de niveau.
sidebar_position: 2
---

# Actions de niveau

Chaque ligne de niveau de l'arborescence de structure possède un menu **Actions**. Servez-vous-en pour ajouter des niveaux et des articles, réordonner ou copier des niveaux et les supprimer.

![Menu Actions d'un niveau de structure](/img/manual/fr/level-actions/01-actions-menu.webp)

1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Cliquez sur **Actions** sur la ligne du niveau que vous souhaitez traiter.
3. Choisissez une action :

   | Action | Effet |
   | ------ | ------------ |
   | **Insérer la branche** | Ouvre le formulaire de niveau. Le nouveau niveau est placé à l'intérieur du niveau actuel. |
   | **Créer un nouvel article** | Ouvre le formulaire d'article avec ce niveau déjà sélectionné. |
   | **Copie le niveau de la structure** | Marque le niveau pour la copie. Un bouton de collage apparaît ensuite sur les autres lignes de niveau. Cliquez sur le bouton de collage de la ligne du niveau cible. Son infobulle indique **Coller la branche**. Le niveau y est copié avec ses articles et ses niveaux enfants. |
   | **Couper la branche** | Marque le niveau pour le déplacement. Un bouton de collage apparaît ensuite sur les autres lignes de niveau. Cliquez sur le bouton de collage de la ligne du niveau cible. Son infobulle indique **Coller la branche**. Le niveau y est déplacé. |
   | **Tri croissant** | Déplace le niveau d'une position vers le haut parmi ses voisins. |
   | **Tri décroissant** | Déplace le niveau d'une position vers le bas parmi ses voisins. |
   | **Effacer la branche** | Marque le niveau et tout ce qu'il contient comme supprimés. |

:::note
Les commandes de tri ne fonctionnent que lorsqu'un niveau possède un voisin dans la direction demandée. Un niveau ne peut pas être déplacé à l'intérieur de lui-même.
:::

## Modifier un niveau de structure {/* #edit-a-structure-level */}
Cliquez sur le bouton crayon pour ouvrir le formulaire de niveau.

![Formulaire d'un niveau de structure](/img/manual/fr/level-actions/02-level-form.webp)

L'en-tête du formulaire indique le niveau parent, par exemple **Site structure (Child of): Home**. Les champs les plus courants :

| Champ | Utilisation |
| ----- | --- |
| **Titre de catégorie** | Le nom affiché dans les menus et l'arborescence de structure. Obligatoire. |
| **Titre alternatif de catégorie** | Un second nom pour le niveau, si vous en avez besoin. |
| **Alias de cette catégorie** | La partie de l'adresse web correspondant à ce niveau. Les boutons voisins remplissent l'alias à partir du titre et du parent. |
| **Titre du site** | Remplace le titre de la page dans l'onglet du navigateur. |
| **Mots clés** | Mots-clés pour les moteurs de recherche. |
| **Texte d’information catégorie** | Texte de description libre pour le niveau. |
| **Gabarit** | Le modèle de mise en page utilisé pour les pages de ce niveau. |
| **Paramètres** | Fichier de paramètres facultatif qui remplace les paramètres par défaut de ce niveau. |
| **Valeur de tri** | Position manuelle parmi les niveaux frères. |
| **Mettre de l’ordre dans les articles assignés** | Manière dont les articles de ce niveau sont listés : manuellement, par date ou par titre, par ordre croissant ou décroissant. |

D'autres interrupteurs pour la visibilité, le cache, la recherche et le partage social se trouvent plus bas dans le formulaire. Utilisez **Valider les modifications** pour enregistrer et rester sur le formulaire, **Enregistrer & fermer** pour enregistrer et revenir à l'arborescence de structure, ou **Annuler** pour quitter sans enregistrer.

La section **État du menu 'frontend'** contient les interrupteurs de visibilité :

| Interrupteur | Effet |
| --- | --- |
| **Caché** | Le niveau reste accessible par URL mais est omis des menus |
| **Visible lorsqu’activé** | N'affiche le niveau dans les menus que lorsqu'il est actif |
| **Visible uniquement pour les utilisateurs enregistrés** | Verrouille le niveau et tous les niveaux situés en dessous pour les visiteurs anonymes ; ils sont envoyés vers le formulaire de connexion frontend |

Voir [Protéger du contenu par la connexion frontend](../protect-content/01-protect-content.md) pour la configuration du formulaire de connexion et les interrupteurs associés des parties de contenu et des fichiers.

:::tip
Lorsque `usergroup_support` est activé dans `include/config/conf.inc.php`, le formulaire affiche un sélecteur supplémentaire **Accès (Groupe & d’utlisateurs)**. Ce paramètre est expérimental et le frontend n'évalue pas encore les groupes enregistrés.
:::

## Étapes suivantes {/* #next-steps */}
- Comprendre l'organisation de l'arborescence : [Arborescence de structure](01-structure-tree.md).
- Créer un article dans un niveau : [Créer un article](../articles/01-create-article.md).
- Réorganiser les niveaux et les articles : [Déplacer et trier](../articles/03-move-and-sort.md).
