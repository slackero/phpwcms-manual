---
title: Livre d'or/commentaire
description: Recueillir les entrées des visiteurs dans un livre d'or ou une liste de commentaires avec captcha, connexion et téléversement d'image facultatifs.
sidebar_position: 28
---

# Livre d'or/commentaire

Utilisez la partie de contenu **Livre de visites/commentaires** pour ajouter un formulaire de signature et une liste d'entrées de visiteurs pour une page de livre d'or ou pour des commentaires sur un article. Les entrées sont stockées séparément du texte de l'article, modifier l'article ne les supprime donc pas.

![Paramètres du livre d'or et des commentaires dans l'éditeur d'article](/img/manual/fr/guestbook/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page du formulaire, de la liste d'entrées et des messages. |
| Alias ID | ID d'une autre partie de contenu Guestbook/comment dont cette partie affiche et recueille les entrées. Laissez vide pour un fil séparé. |
| Listing | **Lister toutes les entrées** affiche toutes les entrées sur une page. **Liste à bulles** pagine et utilise **Par page** pour le nombre d'entrées par page. |
| Show for users logged in only | Les visiteurs non connectés voient une indication de connexion au lieu du formulaire et de la liste. |
| Post for users logged in only | La liste reste publique. Les visiteurs non connectés voient une indication de connexion au lieu du formulaire. |
| Image upload | Autorise une image avec chaque entrée. Définissez la limite **Taille du fichier** pour les téléversements. |
| Sorting | **Date/time Descending** affiche les entrées les plus récentes en premier. **Date/time Ascending** affiche les plus anciennes en premier. |
| Verification | Active le captcha. **Longueur de code du captcha** définit le nombre de caractères du code. |
| URL | **Activer la validation d’URL distante** vérifie une adresse de site web soumise avant d'accepter l'entrée. |
| Banned words | Mots filtrés des entrées, séparés par des espaces. |
| Flooding | Durée minimale en secondes entre deux messages. **Placer un cookie** définit aussi un cookie pour la vérification. |
| Notify by email | Envoie une notification pour chaque nouvelle entrée à l'adresse e-mail que vous saisissez. |
| Edit | Ouvre la liste des entrées existantes pour les modifier ou les mettre à la corbeille. |

## Remarques {/* #notes */}
:::note
Les entrées sont stockées séparément de l'article. Les modifications de l'article ne les suppriment pas.
:::

:::note
Les options réservées aux utilisateurs connectés utilisent l'état de connexion du visiteur au frontend. Le site a besoin d'une partie de contenu Connexion frontend pour que les visiteurs puissent se connecter.
:::

:::note
Les notifications e-mail utilisent un message par défaut sauf si un message de notification personnalisé est installé.
:::

:::note
Le formulaire d'entrée permet aux visiteurs d'afficher leur adresse e-mail, de la masquer ou d'afficher une adresse obscurcie.
:::

:::note
La valeur **Par page** s'applique uniquement lorsque **Lister** est défini sur **Liste à bulles**.
:::

:::note
Les entrées sont triées par leur date et heure de création.
:::

:::note
La liste **Mots interdits** filtre les nouvelles entrées et les entrées existantes.
:::

:::note
Avec **Upload d’image** activé, les visiteurs peuvent joindre une image au format JPG, GIF ou PNG.
:::

:::tip
Utilisez le même **ID alias** dans plusieurs parties de contenu pour partager un même fil d'entrées.
:::

:::warning
Marquez une entrée comme corbeille dans la zone **Éditer** pour la masquer de la liste.
:::

:::warning
Les messages contenant du balisage de lien sont traités comme du spam et masqués de la liste.
:::

## Voir aussi {/* #see-also */}
- [Connexion frontend](34-frontend-login.md)
- [Formulaire](25-form.md)
- [Newsletter](27-newsletter-cp.md)
