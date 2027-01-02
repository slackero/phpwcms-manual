---
title: Conseils pour l'administrateur
description: "Recettes pratiques pour les administrateurs de site : récupération de compte, redirections et pages 404, contrôle du cache, e-mail et SMTP, maintenance des images, fichiers crawler et sécurité."
sidebar_position: 2
---

# Conseils pour l'administrateur

Recettes pour faire fonctionner un site phpwcms 2.x : récupérer un compte bloqué, nettoyer les accès 404, contrôler le cache du navigateur, assurer la livraison des e-mails, garder les images en bon état et protéger l'installation.

## Compte bloqué : réinitialiser le compte administrateur {/* #locked-out-reset-the-administrator-account */}

Les mots de passe du backend sont stockés sous forme de hachages `password_hash()` depuis phpwcms 2.x. Les noms de connexion et les mots de passe tiennent compte de la casse.

Si vous pouvez encore vous connecter avec un autre administrateur, ouvrez **Users** et réinitialisez le mot de passe à cet endroit. Si aucun administrateur ne peut se connecter, réinitialisez le mot de passe dans la base de données :

1. Générez un nouveau hachage sur le serveur, avec PHP 8.5 :

```bash
php -r 'echo password_hash("YourNewPassword", PASSWORD_DEFAULT), PHP_EOL;'
```

2. Ouvrez la table des utilisateurs, par défaut `phpwcms_user` (votre installation peut utiliser un autre préfixe de table), dans un outil de base de données.
3. Trouvez la ligne de l'administrateur et remplacez `usr_pass` par le hachage complet, y compris le préfixe `$2y$…`.
4. Enregistrez et connectez-vous avec le nouveau mot de passe.

:::warning
Ne collez jamais une ancienne valeur MD5 ni un mot de passe en clair dans `usr_pass`. Seule la valeur hachée fonctionne. Remplacez le mot de passe temporaire immédiatement après la connexion.
:::

Les mots de passe des utilisateurs du frontend sont distincts. Les utilisateurs de la [partie de contenu Connexion frontend](../editor/content-parts/34-frontend-login.md) réinitialisent leur mot de passe via son flux de mot de passe oublié.

## Redirections et pages 404 {/* #redirects-and-404-pages */}

phpwcms 2.x dispose d'un gestionnaire de redirections, les anciens scripts PHP de redirection ne sont plus nécessaires.

1. Définissez `$phpwcms['log_404error'] = true;` dans `include/config/conf.inc.php` pour enregistrer les URL manquantes.
2. Laissez des visiteurs accéder aux anciennes adresses, puis ouvrez **Administration → Lien & Redirection** dans le backend.
3. Créez des entrées de redirection avec le statut `301` pour les déplacements permanents, `302` ou `307` pour les temporaires. Les cibles peuvent être un niveau de structure, un article, un alias ou une URL libre.
4. Désactivez à nouveau `log_404error` lorsque vous avez terminé.

Pour une page d'erreur personnalisée, créez un article dans un niveau masqué et donnez-lui l'alias `r404`. Faites pointer le serveur web vers lui :

```apache
ErrorDocument 404 /index.php?r404
```

Adaptez le chemin pour une installation dans un sous-répertoire. La page rend le bloc `[404]…[/404]` de votre modèle, elle peut donc inclure un formulaire de recherche ou des liens utiles.

Pour laisser phpwcms canoniser les URL en double, utilisez `force301_id2alias` (les URL d'ID redirigent vers l'URL d'alias) et `force301_2struct` (les articles des niveaux à un seul article redirigent vers l'URL du niveau). Les deux sont décrits dans [Paramètres SEO](../administrator/seo-settings/01-seo-settings.md).

## Contrôler le cache du navigateur {/* #control-browser-caching */}

phpwcms 2.x rend chaque page à la requête. Il n'existe pas de table de cache de pages. Les paramètres de cache ne contrôlent que les en-têtes de cache HTTP, et avec les valeurs par défaut rien n'est mis en cache par les navigateurs.

- **À l'échelle du site :** `cache_timeout` dans **Système → Configuration**, sous **Cache**. `0` n'envoie aucun en-tête de cache ; une valeur en secondes envoie `Cache-Control: public, max-age=…`, `Expires`, `Last-Modified` et `Pragma`.
- **Par niveau de structure :** le paramètre de cache du niveau remplace la valeur globale par défaut, ou désactive la mise en cache pour ce niveau.
- **Par article :** le paramètre de cache de l'article remplace à nouveau.

Les pages avec connexion frontend, formulaires ou autres données de session envoient automatiquement des en-têtes no-cache.

:::tip
Si les visiteurs voient encore un ancien contenu après une modification, des navigateurs ou un proxy détiennent une copie en cache. Vérifiez d'abord les en-têtes de réponse ; définissez `cache_timeout` sur `0` sauf si vous publiez intentionnellement des pages cacheables.
:::

Le cache d'images est différent : les vignettes générées sont des fichiers dans `content/images/`. **Système → Vider le cache des images** les supprime ; elles se reconstruisent à la requête suivante. Voir [Cache et performances](../administrator/cache-performance/01-cache-performance.md).

## Livraison des e-mails et SMTP {/* #mail-delivery-and-smtp */}

Ouvrez **Système → Configuration**, groupe **Email**, et utilisez **Envoyer un e-mail de test** après chaque modification.

1. **From / Reply-To Email** doit appartenir à votre domaine, sinon les fournisseurs refusent ou réécrivent l'e-mail. Configurez SPF et DKIM pour le domaine.
2. **PHP mail()** ne fonctionne que si l'hébergeur l'autorise. **SMTP Server** est le choix fiable.
3. Pour SMTP, demandez l'hôte exact à votre fournisseur. Combinaisons courantes :
   - Port `25`, chiffrement **Aucun** — essayez d'abord ; cela fonctionne sur de nombreux hébergeurs.
   - Port `587`, chiffrement **STARTTLS (TLS)**
   - Port `465`, chiffrement **SMTPS (SSL)**
4. Activez **Use SMTP Authentication** lorsque le serveur exige une connexion, et saisissez utilisateur et mot de passe.
5. Pour les comptes Microsoft 365, Exchange Online ou Google, choisissez OAuth2 comme type d'authentification et sélectionnez le fournisseur. Générez le jeton d'actualisation sur le serveur :

```bash
php bin/get-oauth-token.php --provider=azure --client-id=<id> --client-secret=<secret> --tenant-id=<tenant>
```

Pour Google, utilisez `--provider=google` ; fournissez l'ID client et le secret de votre application OAuth2.

Si l'e-mail échoue encore, définissez `SMTP_DEBUG` sur `1`–`4` dans `include/config/conf.inc.php` pour obtenir la sortie du protocole, reproduisez l'envoi et retirez le paramètre ensuite. Vérifiez aussi que l'hébergeur ne bloque pas les e-mails sortants.

:::note
L'ancien [Générateur de formulaire e-mail (ancien)](../editor/content-parts/26-email-form-old.md) est hérité. Construisez les nouveaux formulaires avec la [partie de contenu Formulaire](../editor/content-parts/25-form.md) actuelle.
:::

## Protection contre le spam {/* #spam-protection */}

- **Formulaires :** ajoutez un champ de protection à chaque formulaire. **Math spam protect** et les deux types de champ captcha sont locaux et ne nécessitent aucun service tiers ; reCAPTCHA nécessite des clés. Voir [Formulaire](../editor/content-parts/25-form.md).
- **Suivi de formulaire :** conserve l'expéditeur, l'heure et la durée dans une table séparée et rejette les répétitions suspectes. Il stocke des données personnelles ; désactivez-le par formulaire lorsque vous n'en avez pas besoin. `enable_GDPR` est activé par défaut et anonymise les adresses IP stockées.
- **Adresses e-mail dans le contenu :** activez le script de rendu fourni `makeEmailSpamSave.php`. Il obscurcit les liens `mailto:` et les adresses e-mail écrites. L'ancienne balise de remplacement `{NOSPAM_EMAIL}` n'existe pas en 2.x.
- **Livre d'or :** les vérifications de flood et de temps font partie des paramètres de la partie de contenu ; voir [Livre d'or](../editor/content-parts/28-guestbook.md).

## Maintenance des images {/* #image-maintenance */}

**Système → Vider le cache des images** supprime chaque fichier d'image généré dans `content/images/` et indique le nombre. Les originaux dans `filearchive/` restent intacts ; les images se régénèrent à la requête suivante.

- Changer la qualité JPEG ou WebP, les tailles d'aperçu ou le moteur graphique nécessite un vidage du cache. Sinon, les anciens fichiers avec les paramètres précédents continuent d'être servis.
- Les paramètres de qualité s'appliquent à GD2 ainsi qu'à Imagick et aux outils en ligne de commande.
- Une URL de test directe isole le pipeline de redimensionnement : ouvrez `/img/cmsimage.php/100x100x1x90/<file-id>.jpg` dans le navigateur. Pas d'image signifie que le moteur est indisponible, que les permissions sont incorrectes ou que la taille n'est pas autorisée.
- Les administrateurs peuvent restreindre les tailles dynamiques avec `cmsimage_settings` ; une taille non listée échoue alors. `cmsimage_redirect` redirige vers l'URL de l'image générée au lieu de la diffuser.

Si la liste du centre de fichiers cesse de se charger après le téléversement d'une image, désactivez les vignettes de liste pour votre session en ouvrant `include/inc_act/act_file.php?thumbnail=0` pendant que vous êtes connecté, supprimez l'image défaillante, puis réactivez avec `?thumbnail=1`.

## Fichiers crawler et sitemap {/* #crawler-files-and-sitemap */}

- Copiez `example.robots.txt` en `robots.txt` et adaptez-le. Il exclut le backend et les chemins internes. Les URL de téléchargement sous `download.php` ne sont intentionnellement pas indexées ; pour indexer des fichiers, il faudrait exposer `filearchive/`, ce qui n'est pas recommandé.
- Le sitemap XML est généré par `sitemap.php`. Seuls les niveaux et articles dont l'interrupteur **Plan du site** est activé apparaissent. Soumettez `https://<your-site>/sitemap.php` aux moteurs de recherche.
- Le sitemap est mis en cache 12 heures dans le dossier `cache/` du stockage privé. Supprimez le fichier de cache à cet endroit pour forcer une actualisation après de grandes modifications.
- Les URL statiques supplémentaires vont dans `include/config/sitemap.custom.ini` et `sitemap.custom.php`.

Les détails se trouvent dans [Paramètres SEO](../administrator/seo-settings/01-seo-settings.md).

## Collisions d'alias et noms réservés {/* #alias-collisions-and-reserved-names */}

Les alias entrant en collision avec des noms internes (`print`, `id`, `aid`, `page`, `r404`, `sitemap`, …) ne sont pas refusés : phpwcms ajoute un suffixe tel que `-view`, `_20261013` ou `-12`. Ajoutez vos propres noms bloqués avec `$phpwcms['reserved_alias']` :

```php
$phpwcms['reserved_alias'] = ['myreserved-alias', 'blocked'];
```

## Routine de sécurité {/* #security-routine */}

1. Maintenez phpwcms et PHP à jour. Voir [Mises à jour](../administrator/updates/01-updates.md).
2. Après chaque mise à jour, ouvrez **Système → Contrôle de sécurité** et exécutez *Repair safe findings*. Les mises à jour ignorent `content/`, `upload/`, `filearchive/` et `include/config/`, les fichiers de protection de ces dossiers ne sont donc pas actualisés automatiquement.
3. Supprimez le répertoire `setup/` après l'installation ; voir [Installer phpwcms](../getting-started/01-install.md).
4. Signalez les vulnérabilités via la politique de sécurité du projet : [SECURITY.md](https://github.com/slackero/phpwcms/blob/v2-dev/SECURITY.md) et les avis publiés.

## Ce que vous avez appris {/* #what-you-learned */}

- Comment récupérer l'accès administrateur.
- Comment fonctionnent les redirections, les pages 404 et les en-têtes de cache en 2.x.
- Quels paramètres SMTP et quels outils de test permettent la livraison des e-mails.
- Comment nettoyer et diagnostiquer les images et quels fichiers crawler importent.

## Étapes suivantes {/* #next-steps */}

- [Dépannage](troubleshooting.md)
- [Conseils pour l'intégrateur](integrator-tips.md)
- [Mises à jour](../administrator/updates/01-updates.md)
