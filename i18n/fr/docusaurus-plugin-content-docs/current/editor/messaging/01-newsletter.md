---
title: Newsletter
description: Créer des numéros de newsletter, gérer leur file d'envoi et les envoyer à vos abonnés.
sidebar_position: 1
---

# Newsletter

Le menu **Messages** contient trois entrées : **Lettres d’infos > expédiées**, **Lettres d’infos > abonnés** et **Lettres d’infos > catégories**. Utilisez **Lettres d’infos > expédiées** pour rédiger un numéro, préparer ses destinataires et l'envoyer. phpwcms 2.x ne propose pas de messagerie interne entre utilisateurs du backend dans ce menu ; les anciennes pages Message center et New message ne sont pas accessibles. Les formulaires de contact et les autres formulaires du frontend envoient leurs données par e-mail.

:::note
Seuls les super administrateurs peuvent ouvrir les pages de newsletter. Le menu **Messages** exige aussi des permissions de newsletter dans votre groupe d'utilisateurs et n'affiche que les entrées autorisées par ces permissions.
:::

![Page de vue d'ensemble de la newsletter avec le menu Communication, la liste de numéros vide et les boutons Create new](/img/manual/fr/communication-newsletter/01-newsletter.webp)

## Vue d'ensemble de la newsletter {/* #newsletter-overview */}
Ouvrez **Messages** dans le menu principal et choisissez **Lettres d’infos > expédiées**. La carte **Overview Newsletter** liste tous les numéros avec ces colonnes :

| Colonne | Signification |
| --- | --- |
| Subject | Ligne d'objet de la newsletter. |
| Language | Langue de la newsletter. |
| Start date | Date de publication de la newsletter. |
| Last sending | Date et heure du dernier lot d'envoi. |
| Total/Queuing/Sent/Open | Nombre de destinataires au total, en file d'envoi, envoyés et ouverts. |

Cliquez sur **Nouveau** pour ouvrir un formulaire de newsletter vide. Sur une ligne, le bouton crayon ouvre **Éditer lettre d’infos**, le bouton de copie crée un **Dupliquer**, et le bouton corbeille supprime le numéro. Le bouton avion en papier ouvre la vue d'envoi pour un numéro actif qui possède une file.

## Créer une newsletter {/* #create-a-newsletter */}
1. Ouvrez **Messages** et choisissez **Lettres d’infos > expédiées**.
2. Cliquez sur **Nouveau**.
3. Remplissez les champs et le contenu du numéro.
4. Activez **Newsletter est activée** pour construire la file d'envoi. Tous les destinataires vérifiés des abonnements sélectionnés sont ajoutés à la file par lots lorsque vous enregistrez.
5. Cliquez sur **Enregistrer & fermer** pour enregistrer la newsletter et revenir à la vue d'ensemble.
6. Ouvrez la vue d'envoi avec le bouton avion en papier pour envoyer le numéro.

:::warning
Désactiver **Newsletter est activée** supprime de la file les lignes non envoyées. Réactiver la newsletter réinitialise les anciennes lignes non envoyées et reconstruit la file.
:::

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Start date | Date de publication affichée dans la vue d'ensemble. |
| Subject | Ligne d'objet. Obligatoire. |
| From name | Nom de l'expéditeur affiché dans l'e-mail. |
| From email | Adresse e-mail de l'expéditeur. Doit être une adresse valide. |
| Reply email | Adresse de réponse de la newsletter. Doit être une adresse valide. |
| Language | Langue de la newsletter. |
| Subscription | Listes d'abonnement qui reçoivent le numéro. **Tous les abonnements** envoie à chaque abonné vérifié. |
| Template | Modèle de newsletter facultatif qui enveloppe le contenu. |
| HTML newletter content | Corps HTML de l'e-mail, modifié dans l'éditeur WYSIWYG. |
| TEXT newletter content | Corps texte brut de l'e-mail. |
| Placeholder | Cliquez sur un badge d'espace réservé pour l'insérer à la position du curseur dans le dernier champ de contenu HTML ou texte qui avait le focus. |
| Status | Interrupteur **Newsletter est activée**. La note **Tous les destinataires seront mis dans file d’attente** explique l'effet. |

Les espaces réservés disponibles sont `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###` et `###OPENER###`. L'expéditeur les remplace par destinataire. `###OPENER###` insère l'image de suivi qui compte l'ouverture d'une newsletter.

:::note
Le compteur **Ouvrir** compte l'image de suivi `###OPENER###`. Les destinataires sans e-mail HTML reçoivent une version texte du contenu HTML.
:::

## Envoyer une newsletter {/* #send-a-newsletter */}
1. Ouvrez la vue d'envoi avec le bouton avion en papier de la vue d'ensemble de la newsletter.
2. **Envoyer la lettre d’infos** est activé lorsque vous saisissez une adresse **Email de test** valide ou cochez **Oui, envoyer la newsletter à tous les destinataires!** dans la partie **Confirmer l’envoi**. Il n'y a pas d'action d'envoi de test distincte.
3. Saisissez une adresse **Email de test** et cliquez sur **Envoyer la lettre d’infos** pour envoyer un message de test à cette adresse. Lorsqu'une adresse de test est renseignée, le bouton envoie uniquement à l'adresse de test. Un message de test ne touche pas à la file d'envoi.
4. Pour envoyer à tous les destinataires en file, laissez **Email de test** vide et cochez **Oui, envoyer la newsletter à tous les destinataires!**
5. Sélectionnez éventuellement le nombre de **Destinataire** par boucle et la **Pause :** en secondes entre les lots.
6. Cliquez sur **Envoyer la lettre d’infos**.
7. Gardez la fenêtre du navigateur ouverte pendant le processus d'envoi. La carte **Processus d’envoi** affiche la progression des lots.

:::warning
Enregistrez la newsletter avant de l'envoyer. Les modifications non enregistrées ne sont pas utilisées pour l'envoi.
:::

:::warning
L'envoi est piloté par la fenêtre du navigateur ouverte. N'arrêtez pas le processus d'envoi, sinon un destinataire peut recevoir la newsletter plus d'une fois.
:::

## Étapes suivantes {/* #next-steps */}
- Gérer les abonnés : [Abonnés à la newsletter](02-subscribers.md).
- Regrouper les destinataires en listes : [Abonnements à la newsletter](03-subscriptions.md).
- Ajouter le formulaire d'abonnement à une page : [Partie de contenu Newsletter](../content-parts/27-newsletter-cp.md).
- Lire la présentation du module : [Newsletter](../modules/06-newsletter.md).
