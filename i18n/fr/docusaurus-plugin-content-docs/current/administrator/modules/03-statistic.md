---
title: "Statistiques"
description: "Consulter les rapports sur l'état des articles, les téléchargements, les abonnements à la newsletter, le journal SEO, les sondages, le livre d'or et les connexions."
sidebar_position: 3
---

# Statistiques

Le module Statistiques présente des rapports sur des données que d'autres parties de phpwcms stockent déjà. Utilisez-le pour vérifier l'état des articles, le trafic de téléchargement, les abonnements à la newsletter, les référents de moteurs de recherche, les votes de sondage, les entrées du livre d'or et les connexions au backend. Le module n'enregistre pas lui-même de statistiques.

![Vue d'ensemble du module Statistics avec les onglets et les compteurs d'état des articles](/img/manual/fr/statistic/01-statistics.webp)

## Ouvrir un rapport {/* #open-a-report */}
1. Ouvrez **Modules** dans le menu principal et choisissez **Statistiques**.
2. L'onglet **Vue d’ensemble** s'ouvre.
3. Choisissez un onglet en haut de la page.
4. Certains onglets n'apparaissent que lorsque des données correspondantes existent. L'onglet **Utilisateur** n'est visible que par les administrateurs.
5. Dans les onglets **Téléchargements** et **Journal SEO**, utilisez le champ **Rechercher** et le bouton de filtre pour rechercher.
6. Sélectionnez une valeur dans la liste des lignes par page, ou utilisez le champ de page et les flèches, pour parcourir les longues listes.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Overview | Compteurs d'état des articles, alias d'images, parties de contenu utilisées et articles expirés. |
| Downloads | Fichiers du centre de fichiers ayant du trafic de téléchargement. Affiche le nom de fichier, les téléchargements démarrés, les téléchargements terminés et la date de téléversement. |
| Newsletter | Abonnements à la newsletter avec nombres d'abonnés, nombres d'activations et journal des modifications d'abonnés. |
| SEO Log | Chaque visite de moteur de recherche avec date, domaine, position et terme de recherche, plus la liste des **Top 20** requêtes. |
| Polls | Parties de contenu sondage avec nombres de participants. |
| Guestbook | Parties de contenu livre d'or avec nombres d'entrées. |
| User | Les 100 dernières connexions au backend avec nom d'utilisateur et date de connexion. Administrateurs uniquement. |

## Onglet Overview {/* #overview-tab */}
- La carte **Vue d’ensemble** affiche les articles actifs et les compteurs d'état des articles : date de début non atteinte, date de fin atteinte, alias manquant et description manquante.
- Cliquez sur **Compléter les alias ou descriptions manquants** pour ouvrir la page de maintenance des alias et descriptions manquants.
- La carte **Alias d’images** affiche les images du centre de fichiers et les images sans alias.
- La carte **Contenus utilisés** compte les parties de contenu actives par type. Cliquez sur un nom de partie de contenu pour lister les articles qui l'utilisent.
- La carte **Articles expirés** liste les articles dont la date de fin est passée et les articles actifs sans date de fin. Cliquez sur une ligne ou sur le bouton crayon pour ouvrir l'article.

## Onglet Newsletter {/* #newsletter-tab */}
- La carte **Lettres d’infos > expédiées** liste les listes d'abonnement avec leurs nombres d'abonnés.
- La carte **Activations** affiche les abonnés activés et désactivés.
- La carte **Mutations d’abonnés** liste les modifications récentes d'abonnés. La légende explique les numéros d'action : 1 = Re-subscribed, 2 = First time subscribed, 3 = Subscription confirmed, 4 = Unsubscribed.
- Cliquez sur le bouton corbeille pour supprimer une entrée du journal.
- Cliquez sur le bouton de bannissement pour ajouter l'adresse de l'abonné à la liste noire.
- Cliquez sur le bouton de statut pour faire passer une adresse de vérifiée à non vérifiée ou inversement.

:::note
- L'onglet **Téléchargements** n'apparaît que lorsque des fichiers ont du trafic de téléchargement.
- L'onglet **Lettres d’infos > expédiées** n'apparaît que lorsque des adresses de newsletter existent.
- L'onglet **Sondages** n'apparaît que lorsque des parties de contenu sondage actives existent.
- L'onglet **Livre d’or** n'apparaît que lorsque des parties de contenu livre d'or actives existent.
- L'onglet **Journal SEO** utilise son propre filtre, distinct de celui du module SEO Log.
- La liste **Téléchargements** peut être triée par nom de fichier, téléchargements démarrés, téléchargements terminés ou date de téléversement.
- Les vues de rapport ne modifient pas les données de contenu. Les actions de l'onglet **Lettres d’infos > expédiées** modifient les données d'adresses de newsletter.
- L'accès au module suit les paramètres du groupe de modules de l'éditeur de groupes d'utilisateurs.
:::

## Voir aussi {/* #see-also */}
- [SEO Log](02-seolog.md)
- [Flux vers article](01-feedimport.md)
- [Paramètres SEO](../seo-settings/01-seo-settings.md)
