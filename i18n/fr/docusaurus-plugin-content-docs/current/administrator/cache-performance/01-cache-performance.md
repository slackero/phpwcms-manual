---
title: Cache et performances
description: Comprendre comment phpwcms diffuse les pages, ce que contrôlent les paramètres de cache et quelles actions de maintenance effacent les données en cache.
sidebar_position: 1
---

# Cache et performances

phpwcms 2.x rend chaque page à la requête. Il n'existe pas de table de cache de pages complètes dans la base de données, ni de table `phpwcms_cache`. Les paramètres de cache de **Système → Configuration** pilotent les en-têtes HTTP et les délais d'expiration, pas des copies de pages stockées.

![Le groupe de paramètres Cache sur la page Configuration](/img/manual/fr/cache-performance/01-cache.webp)

## Paramètres de cache {/* #cache-settings */}
Ouvrez **Système → Configuration** et développez **Cache** :

| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `cache_enabled` | `0` | Interrupteur hérité conservé pour la compatibilité de configuration. Il n'active pas le cache de pages en 2.x. |
| `cache_timeout` | `0` | Défini sur une valeur en secondes, il fait envoyer aux pages des en-têtes de cache HTTP avec une durée de validité maximale égale à cette valeur. `0` désactive ces en-têtes. |

Lorsque `cache_timeout` est défini, le frontend envoie les en-têtes `Expires`, `Last-Modified`, `Cache-Control` et `Pragma` avec chaque page. La valeur `0` n'en envoie aucun.

La compression de la sortie n'est pas gérée par phpwcms. Le serveur web se charge de la compression gzip ou Brotli.

## Caches de données {/* #data-caches */}
| Cache | Emplacement | Vidé ou reconstruit |
| --- | --- | --- |
| Cache d'images | Fichiers générés dans le répertoire du cache d'images | **Système → Vider le cache des images**. Les nouvelles tailles sont régénérées à la requête suivante. |
| Cache des métadonnées de structure | Valeurs système de la base de données | Reconstruit automatiquement lors du rendu de la page. Aucune action manuelle n'est nécessaire. |
| Cache du sitemap | Fichier sitemap dans le dossier de cache privé du stockage | Reconstruit après 12 heures, ou immédiatement lorsque vous supprimez le fichier. |
| Cache de conversion d'images | Fichiers dans le répertoire du cache d'images | Vidé avec le cache d'images. |

## Actions de maintenance {/* #maintenance-actions */}
**Système → Vider le cache des images** demande une confirmation et supprime tous les fichiers JPG, PNG, GIF, SVG et WebP générés dans le répertoire du cache d'images. Il indique le nombre de fichiers supprimés. Les fichiers sources du stockage restent intacts.

**Système → Supprimer les fichiers effacés** demande une confirmation et traite les fichiers marqués comme supprimés. Selon le paramètre `trash_delete_files`, chaque fichier est supprimé ou déplacé vers le dossier de suppression du stockage. Videz le dossier de suppression manuellement.

## Chargement différé {/* #lazy-loading */}
Le paramètre `lazy_loading` du groupe **Images et médias** contrôle le chargement des images et des iframes :

| Valeur | Effet |
| --- | --- |
| `lazy` | Charge les images lorsqu'elles entrent dans la zone visible. C'est la valeur par défaut et recommandée. |
| `eager` | Charge les images immédiatement. |
| `auto` | Laisse la décision au navigateur. |

Les modèles placent la valeur de chargement différé avec une balise de remplacement dans le balisage de l'image.

## Interrupteurs de performance {/* #performance-switches */}
| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `version_check` | `1` | Recherche les nouvelles versions de phpwcms en ligne. Définissez `0` sur les serveurs sans accès Internet. |
| `gd_memcheck_off` | `0` | Définissez `1` pour ignorer la pré-vérification mémoire PHP avant le redimensionnement d'image GD. |
| `render_clean_html` | `0` | Interrupteur de compatibilité pour le traitement des commentaires HTML. |

## Interrupteurs de débogage {/* #debug-switches */}
| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `db_errorlog` | `false` | Journalise les requêtes et les erreurs de base de données. À activer uniquement pendant le diagnostic d'un problème. |
| `log_404error` | `false` | Journalise les accès 404 pour l'éditeur de redirections. |
| `disable_generator` | `false` | Supprime la balise meta generator et l'en-tête de réponse de version. |
| `disable_processed_in` | `false` | Supprime l'en-tête de réponse indiquant le temps de traitement de la page. |

Désactivez les interrupteurs de débogage après le diagnostic. Le mode whitelabel supprime les en-têtes de version et de temps de traitement indépendamment de ces paramètres.

:::tip
- Après avoir modifié les paramètres d'image, videz le cache d'images. Sinon, les anciennes tailles continuent de servir les dimensions et la qualité précédentes.
- Le répertoire du cache d'images grandit à chaque combinaison distincte de taille, de recadrage, de qualité et de netteté. Videz-le après d'importantes modifications de contenu.
:::

:::note
- Les zones de connexion du frontend démarrent des sessions à chaque requête. Laissez l'initialisation des sessions du frontend désactivée lorsque aucune connexion frontend n'est utilisée. Les user agents de robots ne démarrent jamais de session.
- Supprimer le fichier de cache du sitemap force la génération d'un nouveau sitemap après la publication de contenu.
:::

## Voir aussi {/* #see-also */}
- [Traitement des images](../image-processing/01-image-processing.md)
- [Stockage des fichiers](../file-storage/01-file-storage.md)
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
