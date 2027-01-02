---
title: Abonnés à la newsletter
description: Afficher, filtrer, importer et exporter les abonnés à la newsletter et leur statut de vérification.
sidebar_position: 2
---

# Abonnés à la newsletter

La liste des abonnés contient chaque adresse e-mail abonnée à vos newsletters. Ouvrez **Messages** dans le menu principal et choisissez **Lettres d’infos > abonnés** pour afficher la liste, vérifier le statut de vérification, importer des adresses depuis un fichier CSV ou exporter la liste.

:::note
Seuls les super administrateurs peuvent ouvrir la page. Le menu **Messages** exige aussi des permissions de newsletter dans votre groupe d'utilisateurs.
:::

![Vue d'ensemble des abonnés à la newsletter avec les boutons d'action, les filtres et le tableau des abonnés](/img/manual/fr/communication-subscribers/01-subscribers.webp)

## Liste des abonnés {/* #subscriber-list */}
La carte **Overview Subscribers** liste tous les abonnés avec les colonnes **Email** et **Nom**. Les commandes de pagination se trouvent dans la barre d'outils de filtre au-dessus du tableau et apparaissent lorsque la liste compte plus d'une page.

Utilisez la barre d'outils au-dessus du tableau :

- **Ajouter un destinataire** ouvre le formulaire pour un nouvel abonné.
- **Effacer les doublons** retire les adresses e-mail en double de la liste.
- **Nouvelle importation** ouvre la page d'import CSV.
- **Exporter la sélection** télécharge la liste des abonnés sous forme de fichier tableau HTML nommé `*_newsletterRecipients.html`.

Utilisez la ligne de filtre pour réduire la liste :

- Le bouton œil affiche les abonnés actifs.
- Le bouton œil barré affiche les abonnés inactifs.
- Le bouton enveloppe affiche les abonnés des listes de newsletter.
- Saisissez un terme dans le champ de filtre pour filtrer par adresse e-mail ou par nom, et cliquez sur **Filtrer**.

Chaque ligne propose trois actions :

- Le bouton crayon ouvre l'abonné pour modification.
- Le bouton œil marque l'abonné comme vérifié. Un œil vert signifie vérifié ; cliquez dessus pour passer l'adresse à non vérifiée.
- Le bouton corbeille supprime uniquement cette ligne d'abonné. Les entrées en double de la même adresse restent dans la liste ; utilisez **Effacer les doublons** pour les retirer.

## Ajouter ou modifier un abonné {/* #add-or-edit-a-subscriber */}
1. Cliquez sur **Ajouter un destinataire** ou sur le bouton crayon d'un abonné.
2. Remplissez **Email** et **Nom**.
3. Sélectionnez les listes **Souscription** auxquelles l'abonné appartient.
4. Activez le **État** **Activé** lorsque l'adresse est vérifiée.
5. Cliquez sur **Créer le bloc de contenu** ou **Valider les modifications** pour enregistrer et rester sur le formulaire, sur **Enregistrer & fermer** pour enregistrer et revenir à la liste, ou sur **Fermer** pour revenir sans enregistrer.

:::note
Une ligne d'abonné peut appartenir à plusieurs listes d'abonnement.
:::

:::note
Les abonnés s'inscrivent via la partie de contenu d'abonnement à la newsletter et confirment leur adresse par le lien de vérification de l'e-mail d'inscription.
:::

## Import CSV {/* #csv-import */}
1. Cliquez sur **Nouvelle importation** pour ouvrir la carte **Importer les abonnés à la lettre d’infos**.
2. Préparez un fichier CSV ou TXT avec un abonné par ligne et l'adresse e-mail dans la première colonne. La page indique le format `emailA;nameA` et `"emailB";"nameB"`.
3. Cliquez sur **Sélectionner le fichier CSV** et choisissez le fichier.
4. Saisissez le **Délimeteur**. La valeur par défaut est `;`.
5. Sélectionnez les listes **Souscription** pour les adresses importées.
6. Activez le **État** **Activé** lorsque les adresses importées sont vérifiées.
7. Soumettez le formulaire pour importer les adresses. La page de résultat indique les entrées importées.

:::note
L'import lit l'adresse e-mail dans la première colonne et le nom dans la deuxième colonne.
:::

## Export {/* #export */}
Cliquez sur **Exporter la sélection** pour télécharger la liste des abonnés sous forme de fichier tableau HTML nommé `*_newsletterRecipients.html`. L'export respecte le filtre actif et la sélection actif ou inactif. Il contient les colonnes **verified**, **Email**, **Nom**, **Dernier changement**, **Tous** et une colonne par liste d'abonnement. Le téléchargement s'ouvre dans un nouvel onglet ou une nouvelle fenêtre du navigateur.

## Étapes suivantes {/* #next-steps */}
- Rédiger et envoyer un numéro : [Newsletter](01-newsletter.md).
- Créer des listes d'abonnement : [Abonnements à la newsletter](03-subscriptions.md).
- Ajouter le formulaire d'abonnement à une page : [Partie de contenu Newsletter](../content-parts/27-newsletter-cp.md).
