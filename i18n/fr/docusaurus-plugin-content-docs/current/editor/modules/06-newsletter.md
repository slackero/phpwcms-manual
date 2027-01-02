---
title: Newsletter
description: Créer des numéros de newsletter, gérer les listes d'abonnement et les abonnés, et envoyer des newsletters depuis le navigateur.
sidebar_position: 6
---

# Newsletter

Les outils de newsletter font partie du cœur de phpwcms et se trouvent sous **Messages** dans le menu principal, pas sous **Modules**. Les pages de newsletter nécessitent les droits de super administrateur. Le menu **Messages** exige aussi des permissions de newsletter dans votre groupe d'utilisateurs.

- [Newsletter](../messaging/01-newsletter.md) : créer des numéros, remplir le contenu et les envoyer.
- [Abonnés à la newsletter](../messaging/02-subscribers.md) : afficher, filtrer, importer, exporter et vérifier les adresses.
- [Abonnements à la newsletter](../messaging/03-subscriptions.md) : créer et gérer les listes d'abonnement.

## Points clés {/* #key-facts */}
- Saisissez des espaces réservés tels que `###RECIPIENT_NAME###` dans le champ **Contenu HTML de la lettre d’infos** ou **Contenu TEXTE de la lettre d’infos** du formulaire de numéro. Cliquez sur un badge d'espace réservé pour l'insérer dans le dernier champ qui avait le focus.
- Activez **Newsletter est activée** et enregistrez le numéro pour construire la file. La vue d'envoi s'ouvre depuis l'icône avion en papier de la ligne de vue d'ensemble. L'icône apparaît pour un numéro actif qui possède une file.
- Lorsque le numéro a un corps **Contenu TEXTE de la lettre d’infos**, le mailer l'utilise comme alternative en texte brut. Sans corps texte, le mailer convertit le contenu HTML en texte brut.

:::note
Le formulaire de numéro n'a pas de bouton d'envoi ni de case à cocher save-as-duplicate. Les actions de ligne de la vue d'ensemble sont modifier (crayon), dupliquer (copie) et supprimer (corbeille).
:::

:::note
Une entrée de file a l'un des quatre états : non envoyée, envoyée, erreur ou réinitialisée (jamais envoyée). Un envoi ne sélectionne que les entrées non envoyées. Les destinataires en échec à l'état erreur ne sont pas retentés lors de l'envoi suivant.
:::

:::warning
Réactiver le numéro réinitialise les anciennes entrées non envoyées et reconstruit la file.
:::

## Voir aussi {/* #see-also */}
- Créer et envoyer un numéro : [Newsletter](../messaging/01-newsletter.md).
- Gérer les destinataires : [Abonnés à la newsletter](../messaging/02-subscribers.md).
- Gérer les listes : [Abonnements à la newsletter](../messaging/03-subscriptions.md).
- Ajouter le formulaire d'abonnement à une page : [Partie de contenu Newsletter](../content-parts/27-newsletter-cp.md).
