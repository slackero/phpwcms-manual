---
title: Modèles d'e-mail
description: Modifiez les sujets, les contenus HTML et texte brut des e-mails transactionnels de phpwcms, utilisez des espaces réservés, rétablissez les valeurs par défaut et envoyez des messages de test.
sidebar_position: 1
---

# Modèles d'e-mail

phpwcms envoie des e-mails transactionnels tels que les réinitialisations de mot de passe, les notifications de compte et les alertes de sécurité. **Administration → Modèles d’e-mails** liste chaque e-mail système par langue et permet de remplacer le sujet, le contenu HTML et la version texte brut de secours.

![La liste Email Templates avec les lignes de modèle, le sujet et le statut](/img/manual/fr/email-templates/01-list.webp)

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté avec un compte disposant de l'autorisation **Modèles d’e-mails**. Voir [Utilisateurs et groupes d'utilisateurs](../users-usergroups/01-users-and-usergroups.md).
- Le transport des e-mails fonctionne. La carte **Envoyer un e-mail de test** envoie avec les paramètres d'e-mail enregistrés dans **Système → Configuration**, groupe **Email**.

## Page de la liste {/* #list-page */}
Utilisez la liste déroulante **Langue de l’interface d’administration** au-dessus de la liste pour choisir la langue dont vous modifiez les modèles. Chaque modèle apparaît avec son nom, sa clé, son sujet et un badge de statut :

| Statut | Signification |
| --- | --- |
| **Par défaut** | Aucune version personnalisée n'est enregistrée. Le contenu fourni est utilisé |
| **Personnalisé** | Une version personnalisée est enregistrée et activée |
| **Inactif** | Une version personnalisée est enregistrée mais désactivée. Le contenu fourni est utilisé |

## Modèles {/* #templates */}
| Modèle | Envoyé lorsque |
| --- | --- |
| Password Reset Request | Un utilisateur demande un lien de réinitialisation du mot de passe sur la page de connexion |
| New User Account Welcome | Un administrateur crée un compte utilisateur et envoie les données du compte |
| User Account Updated | Un administrateur met à jour un compte utilisateur et envoie les données modifiées |
| Account Deactivation Notification | Un administrateur désactive un compte utilisateur |
| Password Changed Confirmation | Un utilisateur modifie ou réinitialise le mot de passe |
| Email Address Changed Notification | Envoyé à l'ancienne adresse lorsque l'adresse e-mail du compte change |
| Security Alert (Failed Login Attempts) | Des tentatives de connexion échouées répétées sont détectées pour un compte |
| Master Email Layout (HTML Shell) | Enveloppe chaque e-mail transactionnel ; contient le document responsive, l'en-tête, le conteneur de contenu et le pied de page |
| Email Header Component | Rendu dans le modèle maître à l'emplacement `{HEADER}` |
| Email Footer Component | Rendu dans le modèle maître à l'emplacement `{FOOTER}` |

## Modifier un modèle {/* #edit-a-template */}
![Modification du modèle Password Reset Request avec les espaces réservés et l'onglet HTML](/img/manual/fr/email-templates/02-edit.webp)

1. Cliquez sur le bouton crayon d'une ligne de modèle.
2. Modifiez le champ **Sujet**.
3. Modifiez l'onglet **HTML Content**. Le balisage HTML est automatiquement enveloppé dans le modèle maître, le modèle ne contient donc que le corps du message.
4. Facultatif : modifiez l'onglet **Plain Text Content**. Il contient la version texte brut de secours pour les clients qui n'affichent pas le HTML.
5. Laissez **Actif** activé (libellé : **Utiliser cette version personnalisée lors de l’envoi d’e-mails**) pour utiliser la version personnalisée. Désactivez-le pour conserver la personnalisation stockée mais envoyer la version fournie.
6. Cliquez sur **Sauvegarder** pour rester sur le formulaire, ou sur **Enregistrer & fermer** pour revenir à la liste. **Retour à la vue d’ensemble** revient à la liste sans enregistrer.

Pour repartir de la version fournie, cliquez sur **Rétablir les valeurs par défaut** dans le formulaire de modification pour supprimer la copie personnalisée de cette langue et de ce modèle. La liste affiche alors ce modèle à nouveau comme **Par défaut**.

:::note
Le modèle **Master Email Layout** contient tout le document HTML. Conservez `{CONTENT}` pour le message interne, `{HEADER}` et `{FOOTER}` pour les blocs d'image de marque et `{TITLE}` pour le titre. Les modèles d'en-tête et de pied de page sont rendus dans ces deux blocs.
:::

:::warning
Un modèle personnalisé est stocké par modèle et par langue. Changer la langue dans la liste déroulante bascule vers les modèles de cette langue ; les autres langues conservent leurs propres personnalisations.
:::

## Espaces réservés {/* #placeholders */}
La carte **Balises disponibles** liste les variables prises en charge par ce modèle. Cliquez sur un badge pour l'insérer à la position du curseur dans l'éditeur actif. phpwcms remplace les espaces réservés lors du rendu de l'e-mail.

| Espace réservé | Valeur |
| --- | --- |
| `{NAME}` | Nom d'affichage ou nom d'utilisateur du destinataire |
| `{LOGIN}` | Nom d'utilisateur |
| `{SITE}` | Nom d'hôte du site web, par exemple `example.com` |
| `{SITE_URL}` | URL complète du site web |
| `{LOGIN_PAGE}` | URL directe de la page de connexion |
| `{ADMIN_EMAIL}` | Adresse e-mail de contact de l'administrateur |
| `{RESET_LINK}` | URL de réinitialisation du mot de passe avec jeton sécurisé |
| `{EXPIRES}` | Délai d'expiration du lien de réinitialisation |
| `{PASSWORD}` | Mot de passe initial ou mis à jour |
| `{NEW_EMAIL}`, `{OLD_EMAIL}` | Nouvelle adresse e-mail et adresse précédente |
| `{IP}` | Adresse IP du client pour la tentative |
| `{DATE}` | Date et heure de la tentative |
| `{LOGO}` | Balise d'image du logo ou nom du site stylisé |
| `{PREHEADER}` | Extrait de texte d'aperçu masqué |
| `{HEADER}`, `{FOOTER}` | Composants d'en-tête et de pied de page rendus de l'e-mail |
| `{TITLE}` | Sujet ou titre de l'e-mail |
| `{CONTENT}` | Contenu du corps de l'e-mail concerné |
| `{BUTTON}` | Balisage du bouton d'appel à l'action |
| `{SIGNATURE}` | Bloc de signature final |
| `{CREDENTIALS_TABLE}` | Tableau à deux lignes avec le nom d'utilisateur et le mot de passe, construit lorsque `{LOGIN}` et `{PASSWORD}` sont définis |

La liste couvre les espaces réservés affichés dans l'éditeur de modèles. `{CREDENTIALS_TABLE}`, `{BUTTON}` et `{SIGNATURE}` sont générés à partir des données de l'e-mail et ne sont pas toujours listés comme badges cliquables.

phpwcms ne remplace que les espaces réservés pour lesquels il a une valeur dans ce modèle. Un espace réservé sans valeur reste en texte brut.

:::tip
Conservez un lien `{RESET_LINK}` ou `{LOGIN_PAGE}` dans les e-mails de compte qui demandent aux utilisateurs de se connecter. Les deux utilisent l'URL du site et le nom du script de connexion issus de la configuration.
:::

## Envoyer un e-mail de test {/* #send-a-test-email */}
1. Ouvrez le formulaire de modification du modèle.
2. Dans la carte **Envoyer un e-mail de test**, saisissez une **Recipient Email**. Le champ est prérempli avec l'adresse du compte connecté.
3. Cliquez sur **Envoyer un e-mail de test**.

phpwcms rend le modèle avec des valeurs d'exemple et l'envoie sous la forme `[TEST] <subject>` via le transport d'e-mail configuré. Pour le modèle maître et les composants d'en-tête et de pied de page, le test utilise un contenu d'exemple. Vérifiez dans Mailpit ou votre boîte de réception le design et la mise en forme avant que les éditeurs reçoivent le message réel.

:::note
L'e-mail de test utilise toujours les paramètres enregistrés du modèle. Enregistrez d'abord vos modifications, puis envoyez le test.
:::

## Voir aussi {/* #see-also */}
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
- [Utilisateurs et groupes d'utilisateurs](../users-usergroups/01-users-and-usergroups.md)
- [Conseils et dépannage pour l'administrateur](../../tips/administrator-tips.md)
