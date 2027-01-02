---
title: Abonnés à la newsletter
description: Afficher, filtrer, importer et exporter les abonnés à la newsletter et leur statut de vérification.
sidebar_position: 2
---

# Abonnés à la newsletter

La liste des abonnés contient chaque adresse e-mail abonnée à vos newsletters. Ouvrez **Communication** dans le menu principal et choisissez **Newsletter subscribers** pour afficher la liste, vérifier le statut de vérification, importer des adresses depuis un fichier CSV ou exporter la liste.

:::note
Seuls les super administrateurs peuvent ouvrir la page. Le menu **Communication** exige aussi des permissions de newsletter dans votre groupe d'utilisateurs.
:::

![Vue d'ensemble des abonnés à la newsletter avec les boutons d'action, les filtres et le tableau des abonnés](/img/manual/fr/communication-subscribers/01-subscribers.webp)

## Liste des abonnés {/* #subscriber-list */}
La carte **Overview Subscribers** liste tous les abonnés avec les colonnes **Email** et **Name**. Les commandes de pagination se trouvent dans la barre d'outils de filtre au-dessus du tableau et apparaissent lorsque la liste compte plus d'une page.

Utilisez la barre d'outils au-dessus du tableau :

- **Add recipient** ouvre le formulaire pour un nouvel abonné.
- **Delete duplicates** retire les adresses e-mail en double de la liste.
- **Import** ouvre la page d'import CSV.
- **Export selection** télécharge la liste des abonnés sous forme de fichier tableau HTML nommé `*_newsletterRecipients.html`.

Utilisez la ligne de filtre pour réduire la liste :

- Le bouton œil affiche les abonnés actifs.
- Le bouton œil barré affiche les abonnés inactifs.
- Le bouton enveloppe affiche les abonnés des listes de newsletter.
- Saisissez un terme dans le champ de filtre pour filtrer par adresse e-mail ou par nom, et cliquez sur **Filter**.

Chaque ligne propose trois actions :

- Le bouton crayon ouvre l'abonné pour modification.
- Le bouton œil marque l'abonné comme vérifié. Un œil vert signifie vérifié ; cliquez dessus pour passer l'adresse à non vérifiée.
- Le bouton corbeille supprime uniquement cette ligne d'abonné. Les entrées en double de la même adresse restent dans la liste ; utilisez **Delete duplicates** pour les retirer.

## Ajouter ou modifier un abonné {/* #add-or-edit-a-subscriber */}
1. Cliquez sur **Add recipient** ou sur le bouton crayon d'un abonné.
2. Remplissez **Email** et **Name**.
3. Sélectionnez les listes **Subscription** auxquelles l'abonné appartient.
4. Activez le **Status** **Activated** lorsque l'adresse est vérifiée.
5. Cliquez sur **Create** ou **Update** pour enregistrer et rester sur le formulaire, sur **Save & close** pour enregistrer et revenir à la liste, ou sur **Close** pour revenir sans enregistrer.

:::note
Une ligne d'abonné peut appartenir à plusieurs listes d'abonnement.
:::

:::note
Les abonnés s'inscrivent via la partie de contenu d'abonnement à la newsletter et confirment leur adresse par le lien de vérification de l'e-mail d'inscription.
:::

## Import CSV {/* #csv-import */}
1. Cliquez sur **Import** pour ouvrir la carte **Import of newsletter recipients**.
2. Préparez un fichier CSV ou TXT avec un abonné par ligne et l'adresse e-mail dans la première colonne. La page indique le format `emailA;nameA` et `"emailB";"nameB"`.
3. Cliquez sur **Select CSV file** et choisissez le fichier.
4. Saisissez le **Delimeter**. La valeur par défaut est `;`.
5. Sélectionnez les listes **Subscription** pour les adresses importées.
6. Activez le **Status** **Activated** lorsque les adresses importées sont vérifiées.
7. Soumettez le formulaire pour importer les adresses. La page de résultat indique les entrées importées.

:::note
L'import lit l'adresse e-mail dans la première colonne et le nom dans la deuxième colonne.
:::

## Export {/* #export */}
Cliquez sur **Export selection** pour télécharger la liste des abonnés sous forme de fichier tableau HTML nommé `*_newsletterRecipients.html`. L'export respecte le filtre actif et la sélection actif ou inactif. Il contient les colonnes **verified**, **email**, **name**, **last change**, **all** et une colonne par liste d'abonnement. Le téléchargement s'ouvre dans un nouvel onglet ou une nouvelle fenêtre du navigateur.

## Étapes suivantes {/* #next-steps */}
- Rédiger et envoyer un numéro : [Newsletter](01-newsletter.md).
- Créer des listes d'abonnement : [Abonnements à la newsletter](03-subscriptions.md).
- Ajouter le formulaire d'abonnement à une page : [Partie de contenu Newsletter](../content-parts/27-newsletter-cp.md).
