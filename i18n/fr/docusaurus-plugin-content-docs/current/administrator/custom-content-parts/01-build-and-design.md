---
title: Créer et concevoir des parties de contenu personnalisées
description: Créez des définitions de parties de contenu personnalisées avec des champs, des modes, des préréglages et des modèles de départ, et concevez leur balisage de sortie dans template/inc_cntpart/custom/.
sidebar_position: 1
---

# Créer et concevoir des parties de contenu personnalisées

Une partie de contenu personnalisée est une structure de données réutilisable que les éditeurs remplissent via la partie de contenu **Custom CP**. En tant qu'administrateur, vous créez la définition dans **Design → Custom Content Parts** : vous la nommez, choisissez si elle affiche un enregistrement ou une liste et définissez les champs. En tant qu'intégrateur, vous concevez la sortie dans un fichier de modèle ou partez du squelette généré.

![La liste Custom Content Parts dans le menu Design](/img/manual/fr/custom-content-parts/01-list.webp)

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté avec un compte disposant de l'autorisation **Custom Content Parts**. Voir [Utilisateurs et groupes d'utilisateurs](../users-usergroups/01-users-and-usergroups.md).
- Vous savez quelles données les éditeurs doivent saisir. Les définitions sont partagées : modifier l'une modifie chaque partie de contenu qui l'utilise.

## Ouvrir le générateur {/* #open-the-builder */}
1. Dans le backend, ouvrez **Design** → **Custom Content Parts**.
2. La liste affiche chaque définition configurée avec les colonnes **État**, **Titre**, **Identifier Key**, **Mode**, **Fields** et **Actions**.
3. Cliquez sur **Nouveau Custom Content Part** pour ajouter une définition, ou sur le bouton crayon d'une ligne pour en modifier une.

La liste affiche aussi les définitions provenant d'ailleurs et non modifiables dans le backend :

| Badge | Signification |
| --- | --- |
| **Prédéfini** | Un préréglage de fichier JSON livré ou déposé dans le dossier des préréglages ; listé pour utilisation, en lecture seule |
| **Legacy** | Une définition enregistrée via un tableau de configuration hérité ; listée pour utilisation, en lecture seule |

Les entrées en lecture seule affichent **Lecture seule (Fichier)** au lieu des boutons d'action.

## Paramètres de la définition {/* #definition-settings */}
![Modification de la définition Team Members avec le tableau des champs et l'interrupteur de modèle de départ](/img/manual/fr/custom-content-parts/02-edit.webp)

| Champ | Rôle |
| --- | --- |
| Title / Display Name | Nom affiché aux éditeurs dans la liste des types de contenu sous la forme `Custom CP: <title>`. Prend en charge les jetons de langue `@@…@@` |
| Identifier Key / Alias | Clé en minuscules pour les URL, les modèles et le JSON. Caractères autorisés : `a-z`, `0-9`, `-` et `_`. Doit être unique |
| Mode | **Répéteur (Liste)** affiche un ou plusieurs enregistrements triables (par défaut) ; **Élément unique** affiche exactement un enregistrement |
| Description | Courte ligne d'instruction affichée sous le titre dans la liste d'administration **Custom Content Parts** |
| Icon | Classe FontAwesome affichée à côté du titre dans la liste d'administration, par exemple `fa-cube` ou `fa-star` |
| Active | Les définitions inactives restent dans la liste mais ne sont pas proposées aux éditeurs |

:::note
La clé est mise en minuscules et débarrassée des autres caractères lors de l'enregistrement. Dès qu'au moins une partie de contenu utilise la clé, le champ est verrouillé et affiche un badge de verrou avec le nombre d'utilisations. Créez une nouvelle définition au lieu de renommer une clé déjà utilisée par du contenu.
:::

:::note
Un titre sans clé dérive la clé du titre. Deux définitions ne peuvent pas partager la même clé.
:::

## Définitions des champs {/* #field-definitions */}
La carte **Définitions des champs** contient le tableau des champs. Cliquez sur **Ajouter un champ** pour ajouter une ligne, faites glisser la poignée pour réordonner les lignes et cliquez sur le bouton corbeille pour en supprimer une. L'ordre des lignes est celui que voient les éditeurs.

| Colonne | Rôle |
| --- | --- |
| Key (Tag) | Clé du champ en minuscules. Le tableau prévisualise la balise de modèle sous la forme `{FIELD_KEY}` |
| Label / Title | Libellé du champ dans le formulaire de l'éditeur. La deuxième ligne contient le texte de l'espace réservé facultatif |
| Type | Type de champ, voir le tableau ci-dessous |
| Divider | Affiche un séparateur `<hr>` avant ce champ dans le formulaire de l'éditeur |
| Options / Config | Valeurs pour **Dropdown** et **Radio**, et valeur par défaut facultative pour chaque type |
| Action | Supprime la ligne après confirmation |

### Types de champs {/* #field-types */}
| Type | Valeur de la balise de modèle |
| --- | --- |
| Text (Single line) | Texte brut |
| Textarea | Texte multiligne, rendu éventuellement en HTML ou Markdown |
| WYSIWYG Editor | HTML enrichi issu de l'éditeur configuré |
| Dropdown (Select) | Clé de l'option stockée ; conditions par option, voir ci-dessous |
| Radio (Option) | Clé de l'option stockée ; conditions par option, voir ci-dessous |
| Checkbox / Toggle | Un espace lorsqu'il est activé, vide lorsqu'il est désactivé ; utilisez la condition `[FIELD]` pour un texte fixe |
| Integer Number | Nombre entier |
| Decimal / Float | Nombre avec décimales |
| Color Picker | Valeur de couleur |
| Date | Valeur de date |
| File Download | URL de fichier résolue à partir de la sélection du centre de fichiers |
| Image Picker | URL d'image résolue à partir de la sélection du centre de fichiers |
| URL / Link | Adresse web ou lien |

Le formulaire n'expose que les valeurs d'options et la valeur par défaut. Les définitions JSON importées peuvent aussi porter `class`, `attributes`, `wrapper_class` et `label_class` pour un champ ; `attributes` est inséré tel quel et doit provenir uniquement d'une configuration de confiance.

Pour **Dropdown** et **Radio**, remplissez **Options / Configuration** avec une option par ligne sous la forme `key:Label`. Le séparateur `=` est également accepté, et une ligne sans séparateur utilise le même texte comme clé et comme libellé. Une valeur texte contenant deux-points est découpée uniquement au premier deux-points.

`{FIELD_KEY}` affiche la **clé** de l'option stockée, pas son libellé. Pour chaque option, le moteur de rendu remplit aussi une balise conditionnelle nommée `[FIELD_KEY_OPTKEY]…[/FIELD_KEY_OPTKEY]`, où `OPTKEY` est la clé d'option en majuscules. Utilisez ces blocs pour afficher des libellés ou du balisage selon le choix :

```
[STYLE_STYLE1]<strong>Style 1</strong>[/STYLE_STYLE1]
[STYLE_STYLE2]<em>Style 2</em>[/STYLE_STYLE2]
```

Le texte interne du bloc n'est inséré que pour l'option correspondante. `{STYLE_STYLE1}` fonctionne aussi comme espace réservé simple : il affiche la clé de l'option lorsqu'elle correspond et reste vide sinon.

### Clés réservées {/* #reserved-keys */}
Les clés de champ ne doivent pas être des noms de balises standard de parties de contenu phpwcms. Ces clés sont refusées :

`title`, `subtitle`, `attr_class`, `attr_id`, `anchor`, `id`, `before`, `after`, `html`, `text`, `cpt_key`, `module`, `cpt_title`, `cpt_desc`, `item_index`, `item_num`, `item_total`

Choisissez plutôt une clé propre au domaine, comme `headline`, `subline` ou `cta_label`. L'enregistrement est refusé avec un message qui nomme la clé en cause.

:::warning
Modifier la clé d'un champ casse les données existantes : les enregistrements stockés conservent l'ancienne clé et la nouvelle clé reste vide. Préférez ajouter un nouveau champ plutôt que renommer un champ déjà rempli par les éditeurs.
:::

## Modèle de départ et fichiers de modèle {/* #starter-template-and-template-files */}
phpwcms rend une partie de contenu personnalisée via un fichier de modèle. Un fichier de modèle est obligatoire : sans lui, la partie de contenu ne produit aucune sortie. phpwcms recherche les fichiers suivants dans l'ordre et utilise le premier trouvé :

1. `template/inc_cntpart/custom/<key>/default.tmpl`
2. `template/inc_cntpart/custom/<key>/default.html`
3. `template/inc_cntpart/custom/<key>.tmpl`
4. `template/inc_cntpart/custom/<key>.html`
5. `default.tmpl` / `default.html` du jeu de modèles actif en dernier recours

La forme en dossier l'emporte lorsque `default.tmpl` et un fichier plat existent tous les deux. L'interrupteur de modèle de départ écrit toujours la forme en dossier.

### Créer un modèle de départ {/* #create-a-starter-template */}
1. Enregistrez la définition pour que la clé existe.
2. Sur le formulaire de modification, laissez l'interrupteur **Créer automatiquement le fichier de template :** activé pour écrire le squelette à l'enregistrement. Lorsque le fichier existe déjà, l'interrupteur est libellé **Écraser le fichier de template :** et est désactivé par défaut.
3. Vous pouvez aussi copier la zone de texte **Modèle de template de départ** avec **Copier dans le presse-papier** et l'enregistrer manuellement sous le chemin indiqué ci-dessus.

Le formulaire affiche un badge vert avec le chemin dès que le fichier de modèle existe.

### Syntaxe des modèles {/* #template-syntax */}
Le squelette généré montre les balises prises en charge par le moteur de rendu. Chaque balise de section possède une contrepartie `_ELSE` (`[FIELD_KEY_ELSE]…[/FIELD_KEY_ELSE]`, `[TITLE_ELSE]…[/TITLE_ELSE]`, `[ATTR_CLASS_ELSE]…[/ATTR_CLASS_ELSE]`) affichée lorsque la balise est vide :

| Balise | Valeur |
| --- | --- |
| `{FIELD_KEY}` | Valeur du champ `field_key`, clé en majuscules |
| `[FIELD_KEY]…[/FIELD_KEY]` | Section affichée uniquement lorsque le champ a une valeur |
| `{CUSTCTP_FIELD_KEY}`, `[CUSTCTP_FIELD_KEY]…[/CUSTCTP_FIELD_KEY]` | Formes préfixées des mêmes balises ; à utiliser lorsqu'une clé de champ entrerait en collision avec une balise standard de partie de contenu |
| `[TITLE]…[/TITLE]` | Section autour du titre de la partie de contenu |
| `{TITLE}`, `{SUBTITLE}` | Titre et sous-titre de la partie de contenu |
| `[ATTR_CLASS]…[/ATTR_CLASS]` | Section autour de la valeur de l'attribut `class`, pour qu'une classe d'attribut vide ne laisse pas de balisage parasite |
| `{ATTR_CLASS}`, `{ATTR_ID}` | Classe et ID d'attribut issus des paramètres de la partie de contenu |
| `{TEXT}`, `{HTML}` | Contenu des champs texte brut et HTML du formulaire de la partie de contenu |
| `{BEFORE}`, `{AFTER}` | Valeurs d'espacement de la partie de contenu |
| `{ANCHOR}`, `{ID}` | Interrupteur d'ancre et ID de la partie de contenu |
| `{CPT_KEY}`, `{CPT_TITLE}`, `{CPT_DESC}` | Clé, titre et description de la définition de la partie de contenu |

En mode **Répéteur (Liste)**, le modèle utilise aussi des sections d'enregistrement :

| Section | Contenu englobé |
| --- | --- |
| `<!--CUSTOM_HEADER_START//-->…<!--CUSTOM_HEADER_END//-->` | Balisage avant le premier enregistrement |
| `<!--CUSTOM_ENTRY_START//-->…<!--CUSTOM_ENTRY_END//-->` | Un enregistrement ; répété pour chaque entrée |
| `<!--CUSTOM_FOOTER_START//-->…<!--CUSTOM_FOOTER_END//-->` | Balisage après le dernier enregistrement |
| `<!--CUSTOM_ENTRY_SPACER_START//-->…<!--CUSTOM_ENTRY_SPACER_END//-->` | Balisage facultatif inséré entre deux enregistrements ; un saut de ligne en son absence |

Dans le modèle d'entrée, ces balises de boucle sont disponibles :

| Balise | Valeur |
| --- | --- |
| `{ITEM_INDEX}` | Index de l'enregistrement courant, à base zéro |
| `{ITEM_NUM}` | Numéro de l'enregistrement courant, à base un |
| `{ITEM_TOTAL}` | Nombre total d'enregistrements |
| `[ITEM_FIRST]…[/ITEM_FIRST]`, `[ITEM_FIRST_ELSE]…[/ITEM_FIRST_ELSE]` | Rendu pour le premier enregistrement uniquement, ou pour tous les autres |
| `[ITEM_LAST]…[/ITEM_LAST]`, `[ITEM_LAST_ELSE]…[/ITEM_LAST_ELSE]` | Rendu pour le dernier enregistrement uniquement, ou pour tous les autres |
| `[ENTRY_DATA]…[/ENTRY_DATA]` | Conservé par enregistrement puis collecté ; `[DATA]…[/DATA]` dans l'en-tête ou le pied de page reçoit toutes les données d'entrée collectées |

Le mode Single Item rend le modèle une seule fois, sans les trois sections d'enregistrement.

:::tip
Le squelette choisit le balisage selon le type de champ : les cases à cocher affichent un badge, les images une balise `<img>` et les URL un lien. Remplacez l'exemple de balisage et de classes par celui dont votre site a besoin, et conservez les balises de section autour.
:::

:::note
Les modèles personnalisés dans `template/inc_cntpart/custom/` sont des fichiers d'installation. Ils restent en place lors des mises à jour. Conservez-en une copie avec vos sauvegardes de modèles.
:::

## Import et export {/* #import-and-export */}
- **Exporter JSON** sur une ligne de la liste télécharge la définition sous le nom `custom_cpt_<key>.json`.
- **Importer JSON** sur la page de la liste accepte un fichier téléversé ou du JSON collé. L'import crée une nouvelle définition et ignore l'ID stocké ; une définition avec la même clé n'est pas écrasée.
- Un JSON invalide est refusé avec un message et rien n'est enregistré.

Utilisez l'export et l'import pour déplacer une définition entre installations. Livrez le fichier de modèle avec elle et vérifiez les clés de champ et les options dans la copie importée.

## Supprimer une définition {/* #delete-a-definition */}
Utilisez le bouton corbeille sur la ligne de la liste et confirmez. La suppression retire la ligne de définition de **Custom Content Parts** et de la liste des types de contenu. Les parties de contenu qui utilisent déjà la clé conservent leurs enregistrements stockés, et les pages existantes continuent d'être rendues via le fichier de modèle sous `template/inc_cntpart/custom/<key>/`. Les éditeurs ne peuvent plus ajouter de nouvelles parties de contenu de ce type. Recréez une définition avec la même clé pour modifier les valeurs stockées dans le formulaire.

:::warning
La suppression d'une définition n'est pas réversible dans le backend. Exportez-la d'abord lorsque des parties de contenu l'utilisent.
:::

## Vue de l'éditeur {/* #editor-view */}
Les éditeurs ajoutent la partie de contenu Custom CP et choisissent la définition par son titre et son icône. Le formulaire et la gestion des enregistrements sont décrits dans [Custom CP](../../editor/content-parts/36-custom-cp.md).

## Voir aussi {/* #see-also */}
- [Partie de contenu Custom CP](../../editor/content-parts/36-custom-cp.md)
- [Système de modèles](../../integrator/templates/01-template-system.md)
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
