---
title: Whitelabel
description: Activez une licence whitelabel signée et adaptez l'image de marque du backend de phpwcms à la vôtre.
sidebar_position: 1
---

# Whitelabel

Le mode whitelabel remplace le nom et l'identité de phpwcms dans le backend par votre propre marque. Il nécessite une clé de licence valide et signée. Sans clé valide, l'installation conserve l'image de marque phpwcms standard.

![Le groupe de paramètres White Label Branding sur la page Configuration](/img/manual/fr/whitelabel/01-whitelabel.webp)

## Prérequis {/* #requirements */}
- Une clé de licence whitelabel délivrée pour votre installation.
- Une signature valide sur la clé. phpwcms vérifie la signature avant d'activer le mode whitelabel.
- L'extension PHP `sodium`. Elle est facultative pour phpwcms lui-même, mais le whitelabel ne s'active jamais sans elle.
- Un nom d'hôte correspondant au motif de domaine de la clé de licence.

La clé de licence contient le nom du titulaire, le motif de domaine, le nom de marque et une date d'expiration facultative. Une clé expirée désactive le mode whitelabel. Le motif de domaine accepte n'importe quel hôte, un domaine exact ou un domaine générique.

## Activer une licence {/* #activate-a-license */}
1. Ouvrez **Système → Configuration**.
2. Développez **Image de marque white label**.
3. Saisissez la clé de licence dans `whitelabel_key`.
4. Cliquez sur **Enregistrer les valeurs**.

La page enregistre la clé, la vérifie et affiche un avertissement lorsque la clé n'est pas valide pour cette installation. La clé est stockée comme secret. Laissez le champ vide pour conserver la clé actuelle.

Pour supprimer une clé stockée, sélectionnez **Supprimer la licence**, confirmez la boîte de dialogue et cliquez sur **Enregistrer les valeurs**.

L'assistant d'installation valide une clé collée avant l'installation et affiche le titulaire, le domaine et la date d'expiration.

## Paramètres de marque {/* #brand-settings */}
Les champs de marque apparaissent dans le groupe **Image de marque white label** dès qu'une licence valide est active. Les valeurs de configuration l'emportent sur les valeurs de la charge utile de la licence lorsque les deux sont définies.

| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `whitelabel_key` | vide | Clé de licence signée. Vide ou invalide signifie image de marque phpwcms standard. |
| `brand_name` | vide | Nom de produit qui remplace phpwcms dans l'interface du backend, les titres de page, les libellés et les messages. |
| `brand_logo_light` | vide | URL ou chemin du logo pour le thème clair dans l'en-tête du backend et la page de connexion. |
| `brand_logo_dark` | vide | Logo pour le thème sombre. Revient à `brand_logo_light` à défaut. |
| `brand_logo_email` | vide | Logo d'e-mail sous forme d'URL ou d'image matricielle intégrée. PNG, JPG, WebP et GIF sont acceptés. |
| `brand_custom_css` | vide | URL ou chemin de feuille de style appliqué comme lien dans le backend. |
| `brand_support_url` | vide | URL de support ou de documentation. |
| `brand_url` | vide | URL du site web du produit utilisée dans le pied de page. |
| `brand_copyright` | vide | Texte de copyright du pied de page. |

## Ce que change le mode whitelabel {/* #what-whitelabel-mode-changes */}
- Les chaînes de langue du backend et les textes d'interface contenant le nom phpwcms utilisent votre nom de marque.
- Le pied de page du backend, le pied de page de la page de connexion et la boîte de dialogue About affichent votre nom de marque, votre logo, votre URL et votre copyright.
- Les notes de version du panneau System Update utilisent le nom de marque.
- La balise meta generator et les en-têtes de réponse phpwcms sont supprimés.

:::note
- Le préfixe de table de la base de données est indépendant de la licence whitelabel. Une clé de licence ne modifie jamais le préfixe de table.
- Un ancien paramètre de préfixe de table de marque contenu dans une ancienne clé de licence est ignoré. Le préfixe de table provient uniquement de la configuration.
:::

:::warning
Conservez la clé de licence en lieu sûr. La page affiche la clé comme un champ de mot de passe vide après l'enregistrement.
:::

:::tip
Si le mode whitelabel ne s'active pas, vérifiez l'extension `sodium` et confirmez que le nom d'hôte du site correspond au motif de domaine de la licence.
:::

## Voir aussi {/* #see-also */}
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
- [Mises à jour](../updates/01-updates.md)
- [Utilisateurs et groupes d'utilisateurs](../users-usergroups/01-users-and-usergroups.md)
