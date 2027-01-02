---
title: "SEO Log"
description: "Consulter les référents de moteurs de recherche, les termes de recherche et les nombres de visites collectés sur le frontend."
sidebar_position: 2
---

# SEO Log

Le module SEO Log liste les visiteurs arrivés depuis les résultats d'un moteur de recherche. Chaque ligne regroupe les visites répétées pour un même domaine et une même requête, ce qui permet de voir quels moteurs de recherche envoient des visiteurs et quels termes ils utilisent. Le journal se remplit automatiquement lorsque des visiteurs cliquent sur un résultat de recherche.

![Liste du module SEO Log avec le filtre de recherche et le tableau de résultats vide](/img/manual/fr/seolog/01-seolog.webp)

## Consulter le journal {/* #view-the-log */}
1. Ouvrez **Modules** dans le menu principal et choisissez **Journal SEO**.
2. Lisez le tableau. Les lignes sont triées par nombre de visites, du plus élevé au plus faible.
3. Cliquez sur un domaine pour ouvrir l'URL complète du référent dans une nouvelle fenêtre.
4. Saisissez un ou plusieurs termes de recherche dans le champ **Rechercher** pour filtrer la liste.
5. Cliquez sur le bouton de filtre pour appliquer le filtre.
6. Utilisez le champ de page et les boutons fléchés pour passer d'une page à l'autre.
7. Sélectionnez une valeur dans la liste des lignes par page pour modifier le nombre d'entrées par page.

## Filtrer et paginer {/* #filter-and-paginate */}
1. Saisissez un mot ou une expression, par exemple un terme de recherche ou un nom de domaine, dans le champ **Rechercher**.
2. Cliquez sur le bouton **Filtrer**. La liste affiche les lignes dont le domaine ou la requête contient l'un des termes saisis.
3. Saisissez plusieurs termes séparés par des espaces pour afficher les lignes correspondant à l'un quelconque des termes.
4. Videz le champ et cliquez à nouveau sur **Filtrer** pour afficher toutes les lignes.
5. Modifiez la valeur de la liste des lignes par page pour ajuster la taille de la page.
6. Saisissez un numéro de page dans le champ de page ou cliquez sur les boutons fléchés pour changer de page.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Count | Nombre de visites pour le même domaine et la même requête. |
| Domain / Referrer | Domaine du moteur de recherche. Le lien ouvre l'URL complète du référent. |
| Query | Termes de recherche saisis par le visiteur. |
| Search... | Champ de filtre. Séparez plusieurs termes par des espaces. La liste affiche les lignes correspondant à n'importe quel terme. |
| Page | Numéro de page courant et nombre total de pages. |
| Rows per page | Nombre de lignes par page : 10, 25, 50, 100, 250 ou All. |

:::note
- Le journal stocke uniquement les référents de moteurs de recherche. Les visites directes et les référents sans requête de recherche reconnaissable ne sont pas enregistrés.
- Le filtrage fait correspondre le domaine et la requête ensemble. Videz le champ et appliquez le filtre pour afficher à nouveau toutes les lignes.
- Le filtre reste actif jusqu'à ce que vous le vidiez ou mettiez fin à votre session.
- Le journal n'a pas de nettoyage automatique. Les entrées restent jusqu'à leur suppression de la base de données.
- Le module n'a pas de bouton de suppression des entrées du journal.
- Les visites répétées pour le même domaine et la même requête sont regroupées en une ligne. La colonne **Nombre** affiche le total de ces visites.
- L'onglet **Journal SEO** du module Statistics affiche les mêmes données avec les dates et les positions.
- L'accès au module suit les paramètres du groupe de modules de l'éditeur de groupes d'utilisateurs.
:::

:::tip
Si la liste reste vide, vérifiez que la journalisation des référents de moteurs de recherche est activée dans la configuration du site.
:::

## Voir aussi {/* #see-also */}
- [Statistiques](03-statistic.md)
- [Flux vers article](01-feedimport.md)
- [Paramètres SEO](../seo-settings/01-seo-settings.md)
