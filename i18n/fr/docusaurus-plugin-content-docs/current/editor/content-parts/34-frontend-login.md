---
title: Connexion frontend
description: Afficher les formulaires de connexion, de rappel de mot de passe, d'inscription et de profil pour les utilisateurs du frontend.
sidebar_position: 34
---

# Connexion frontend

Utilisez la partie de contenu **Connexion frontend** pour ajouter la connexion, la déconnexion, le rappel de mot de passe, l'inscription et la gestion de profil pour les visiteurs. Utilisez-la pour protéger des articles et des niveaux de structure pour les utilisateurs enregistrés du frontend.

![Paramètres de connexion frontend dans l'éditeur d'article](/img/manual/fr/frontend-login/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page du formulaire de connexion, des formulaires de profil et des messages. |
| Cookie expire | Durée de vie de la connexion Remember en secondes. Cette valeur s'applique uniquement lorsque le visiteur sélectionne Remember. |
| Date format | Format de date utilisé dans l'éditeur de profil. |
| Locale | Langue et région pour les dates de l'éditeur de profil, telles que `de` ou `de_DE`. |
| Validate login against | **Base de données des profils utilisateurs** : accepte les profils utilisateur du frontend. **Base de données des utilisateurs backend** : accepte les utilisateurs du backend. **Accepter l’e-mail comme identifiant** : autorise l'adresse e-mail dans le champ de connexion. |
| Frontend user profile | **Inscription utilisateur** : permet aux visiteurs de créer un profil. **Gestion des utilisateurs** : permet aux visiteurs de modifier leur profil. |
| Alias, aid=ID, id=ID | Page pour le lien de gestion du profil. Saisissez un alias, `aid=ID` ou `id=ID`, ou utilisez le bouton du navigateur d'articles. |

### Formulaires et états {/* #forms-and-states */}
- Un visiteur non connecté voit le formulaire de connexion.
- Un visiteur connecté voit le bloc de connexion et le lien de déconnexion.
- Le formulaire de rappel de mot de passe envoie le nom de connexion ou un nouveau mot de passe.
- Les liens d'inscription et de gestion du profil apparaissent lorsqu'ils sont activés.

## Remarques {/* #notes */}
:::note
Le champ de connexion accepte un nom de connexion. Activez **Accepter l’e-mail comme identifiant** pour accepter aussi les adresses e-mail.
:::

:::note
Le lien de gestion du profil ouvre la page de redirection configurée lorsque **Gestion des utilisateurs** est activé.
:::

:::note
Un rappel de mot de passe avec une adresse e-mail connue envoie le nom de connexion. Avec un nom de connexion connu, il réinitialise le mot de passe et envoie le nouveau mot de passe par e-mail.
:::

:::note
Le cookie Remember n'est défini que lorsque le visiteur sélectionne Remember et que la durée de vie du cookie est supérieure à zéro.
:::

:::note
L'inscription et la modification de profil nécessitent une configuration de formulaire de profil correspondante sur le site. La partie de contenu ajoute les liens et les états.
:::

:::tip
Désactivez **Inscription utilisateur** ou **Gestion des utilisateurs** pour masquer le lien correspondant dans le bloc de profil.
:::

:::warning
Les articles et niveaux protégés redirigent les visiteurs vers la page de connexion définie dans le modèle du site. Après connexion, les visiteurs reviennent sur la page protégée.
:::

:::warning
Pour vous déconnecter, liez vers une page avec le paramètre `feLogout`. La déconnexion met fin à la session frontend pour tout le site et efface aussi une connexion Remember enregistrée pour ce navigateur.
:::

:::warning
Si les deux bases de données de connexion sont désactivées, aucun visiteur ne peut se connecter via cette partie de contenu.
:::

## Voir aussi {/* #see-also */}
- [Protéger du contenu avec la connexion frontend](../protect-content/01-protect-content.md)
- [Livre d'or/commentaire](28-guestbook.md)
- [Formulaire](25-form.md)
- [Langues](../languages/01-languages.md)
