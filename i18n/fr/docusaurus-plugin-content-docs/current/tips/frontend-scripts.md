---
title: Recettes de scripts frontend
description: "Utilisez les scripts frontend fournis avec phpwcms 2.x : activez les exemples prêts à l'emploi, écrivez des balises de remplacement personnalisées et des déclencheurs de parties de contenu."
sidebar_position: 4
---

# Recettes de scripts frontend

phpwcms 2.x fournit un ensemble de scripts frontend prêts à l'emploi dans les dossiers `disabled/` des répertoires de hooks. Beaucoup de fonctionnalités qui nécessitaient des modules complémentaires de la communauté dans phpwcms 1.x ne sont plus qu'à un fichier déplacé. Cette page liste les scripts fournis, montre comment les activer et comment écrire les vôtres.

## Ce que vous allez faire {/* #what-you-will-do */}

- Activer un script fourni en le sortant de `disabled/`.
- Choisir le bon exemple pour une tâche.
- Écrire votre propre script de rendu avec une balise de remplacement personnalisée ou un déclencheur de partie de contenu.

## Comment les scripts frontend se chargent {/* #how-frontend-scripts-load */}

Le mécanisme est décrit sur [Scripts frontend](../integrator/frontend-scripts/01-frontend-scripts.md). Version courte :

- `template/inc_script/frontend_init/` s'exécute avant le rendu de l'article. Utilisez-le pour les redirections, la langue et le contexte.
- `template/inc_script/frontend_render/` s'exécute sur le balisage de page terminé dans `$content['all']`. Utilisez-le pour les remplacements et le balisage ajouté.
- Seuls les fichiers `.php` directement dans le répertoire se chargent, par ordre alphabétique. Les sous-répertoires tels que `disabled/` sont ignorés.
- Les interrupteurs `allow_ext_init` et `allow_ext_render` dans `include/config/conf.inc.php` sont activés par défaut.

Pour activer un exemple, déplacez le fichier d'un niveau vers le haut :

```text
template/inc_script/frontend_render/disabled/h3_menu.php
                                    ↓
template/inc_script/frontend_render/h3_menu.php
```

:::warning
Chaque script s'exécute à chaque requête du frontend. Deux scripts qui remplacent la même balise ou réécrivent `$content['all']` peuvent entrer en conflit. N'activez que ce dont vous avez besoin et vérifiez la page après chaque nouveau script.
:::

## Scripts d'initialisation fournis {/* #shipped-init-scripts */}

Tous les exemples se trouvent dans `template/inc_script/frontend_init/disabled/`.

| Script | Ce qu'il fait |
| --- | --- |
| `lang_redirect.php` | Associe des domaines à des arborescences de langue et redirige avec 301 ; détection facultative de la langue du navigateur. Modifiez le tableau `$_DOMAIN_REDIRECT` en haut. |
| `domaincheck.php` | Redirige les requêtes dont l'hôte ne correspond pas au domaine du niveau vers le bon domaine. |
| `lang.init.php` | Définit la table `$phpwcms['id_lang']` de correspondance niveau-langue et définit la langue du frontend à partir de l'arborescence courante. |
| `inject_body_id.php` | Définit l'ID de structure de premier niveau comme `<body id>`, pratique pour du CSS par section. |
| `trigger_test.php` | Exemple de déclencheur de partie de contenu qui remplace `{CPDATE}` par la date de création de la partie de contenu. |
| `felogin.init.php` | Partie d'initialisation du jeu de scripts de connexion frontend facultatif ; voir `template/inc_script/felogin/README.txt`. |

## Scripts de rendu fournis {/* #shipped-render-scripts */}

Tous les exemples se trouvent dans `template/inc_script/frontend_render/disabled/`.

| Script | Ce qu'il fait |
| --- | --- |
| `h3_menu.php` | Remplace `{H3_MENU}` par un menu de pied de page ou latéral : chaque niveau supérieur en `<h3>` plus son sous-menu. |
| `customPageTitle.php` | Compose le titre de page à partir du nom de niveau, du titre de mise en page et du titre d'article. Modifiez l'ordre et les séparateurs dans le tableau en haut. |
| `keywords.php` | Exemple pour `set_meta()` : étend les mots-clés et définit les balises description, robots et http-equiv. |
| `email_subject.php` | Remplace la valeur du champ caché de formulaire `[%GLOBAL_FORM_SUBJECT%]` par `web form: <page title>`. |
| `makeEmailSpamSave.php` | Obscurcit les adresses e-mail et les liens `mailto:` dans la page terminée. |
| `logged_in.php` | Exemple pour le contenu conditionnel `[LOGGED_IN]…[/LOGGED_IN]` via `render_cnt_template()`. |
| `switchCSS.php` | Sélecteur de feuille de style basé sur un cookie : `?switchCSS=<name>` sélectionne `template/inc_css/alternate/<name>.css`. |
| `switchFontSize.php` | Sélecteur de taille de police basé sur un cookie pour les modèles qui fournissent les liens correspondants. |
| `breadcrumb.php` | Fil d'Ariane alternatif `{BREADCRUMB_ARTICLE}` qui inclut le titre de l'article. |
| `list_form_entries.php` | Rend les entrées de formulaire stockées dans `{FORM_RESULT_LISTING}` avec votre propre balisage d'en-tête, d'entrée et de pied de page. Définissez `FORM_ID` et `FIELDS`. |
| `fe_user.php` | Aide à l'inscription et à la gestion des utilisateurs du frontend (utilise `feuser_regkey`). |
| `grouped-accordion.php` | Accordéon JavaScript natif pour les groupes de parties de contenu. |
| `gallery.php` | Classe de galerie d'images par dossier `phpwcmsImageGallery`. |
| `calendar.php` | Remplace `{CALENDAR}` par un calendrier dynamique construit depuis `template/calendar/calendar.ini`. |
| `vgwort.php` | Pixel de comptage pour VG Wort : lit `VGW:<code>` dans les mots-clés de l'article et remplace `{VGWort}`. |
| `memory_usage.php` | Ajoute l'utilisation mémoire PHP à la page ; pour le débogage uniquement. |
| `menuStructure.php` | Vide `$LEVEL_ID` et les structures avec `dumpVar()` ; pour le débogage uniquement. |
| `felogin.render.php` | Partie de rendu du jeu de scripts de connexion frontend facultatif. |
| `lang.render.php`, `lang_replace.php` | Balises de commutation de langue `{SWITCH_LANG}`, `{LANG}` et filtrage de blocs `[en]…[/en]`. Voir les commentaires dans les fichiers et [Langues](../editor/languages/01-languages.md). |

:::note
`email_subject.php` fonctionne avec la partie de contenu Form actuelle : ajoutez un champ caché dont la valeur est `[%GLOBAL_FORM_SUBJECT%]`, puis utilisez ce champ comme objet de l'e-mail ou comme partie de celui-ci.
:::

## Écrire votre propre script de rendu {/* #write-your-own-render-script */}

Partez du même motif que chaque script fourni :

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

// Replace a placeholder in the finished page
if (str_contains($content['all'], '{YEAR}')) {
    $content['all'] = str_replace('{YEAR}', date('Y'), $content['all']);
}
```

Règles de base :

- N'affichez ni n'imprimez jamais directement. Une sortie avant le rendu du modèle casse les redirections et les cookies (`headers already sent`).
- Échappez les valeurs dynamiques avec `html_specialchars()` lorsque vous construisez du balisage.
- Protégez le travail coûteux avec `str_contains()` afin que les pages sans l'espace réservé ne paient rien.
- Gardez les requêtes de base de données rares ; `_dbQuery()` est disponible lorsque vous avez besoin de données.
- Supprimez le fichier ou renommez-le en `*.php.off` pour désactiver un script.

## Ajouter un déclencheur de partie de contenu {/* #add-a-content-part-trigger */}

Un déclencheur de partie de contenu reçoit chaque partie de contenu rendue et son enregistrement de base de données. Utilisez-le lorsqu'un espace réservé a besoin de valeurs de l'enregistrement telles que la date de création, le commentaire ou l'indicateur de permission.

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

function myCpInfo(string $text, array &$data): string
{
    if (str_contains($text, '{CPINFO}')) {
        $info = 'ID ' . (int)$data['acontent_id'];
        $text = str_replace('{CPINFO}', $info, $text);
    }
    return $text;
}

register_cp_trigger('myCpInfo');
```

Les champs d'enregistrement utiles incluent `acontent_id`, `acontent_type`, `acontent_created`, `acontent_comment` et `acontent_granted`. L'enregistrement du déclencheur prend en charge les modes d'ordre (`FIRST`, `LAST`, `RFIRST`, `RLAST`) et s'exécute depuis un script d'initialisation ou de rendu.

## Déboguer des valeurs {/* #debugging-values */}

- `dumpVar($value)` affiche un vidage lisible de n'importe quelle valeur ; utilisez-le temporairement sur une copie de développement uniquement.
- `memory_usage.php` indique combien de mémoire prend un rendu.
- `menuStructure.php` vide `$LEVEL_ID` et les données de structure.
- Pour des vérifications rapides, ajoutez un script de rendu temporaire qui ajoute un commentaire à `$content['all']`, puis retirez-le.

N'activez jamais le PHP en ligne dans les parties de contenu pour le débogage sur un site avec plusieurs éditeurs. Voir [Passer de phpwcms 1.x](migrating-from-1x.md).

## Ce que vous avez appris {/* #what-you-learned */}

- Comment activer les scripts fournis sans toucher aux fichiers du cœur.
- Quel exemple couvre quelle tâche courante.
- Comment écrire un script de rendu sûr et un déclencheur de partie de contenu.

## Étapes suivantes {/* #next-steps */}

- [Conseils pour l'intégrateur](integrator-tips.md)
- [Référence des scripts frontend](../integrator/frontend-scripts/01-frontend-scripts.md)
- [Dépannage](troubleshooting.md)
