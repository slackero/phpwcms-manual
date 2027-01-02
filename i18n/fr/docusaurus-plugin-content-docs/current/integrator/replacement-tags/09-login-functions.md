---
title: Fonctions de connexion
description: Documente les sections et balises de modèle pour l'état de connexion du frontend et le contrôle d'accès.
sidebar_position: 9
---

# Fonctions de connexion

phpwcms distingue la session du backend (éditeurs, administrateurs) de la session du frontend. La couche de modèle réagit aux deux avec un balisage de section et, lorsque le script felogin facultatif est activé, avec des balises de remplacement de connexion.

## Syntaxe {/* #syntax */}

```
<!--LOGGED_IN_START//-->…<!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//-->…<!--LOGGED_OUT_END//-->
[LOGGED_IN]…[/LOGGED_IN]
```

## Sections LOGGED_IN et LOGGED_OUT {/* #logged_in-and-logged_out-sections */}

Écrivez les deux sections de commentaire n'importe où dans un modèle de mise en page, un modèle de partie de contenu ou le code d'en-tête et de pied de page d'administration. Pendant le rendu de la page, phpwcms vérifie l'état de l'utilisateur du frontend :

- L'utilisateur est connecté : le contenu de la section `LOGGED_IN` est conservé (marqueurs de commentaire supprimés), toute la section `LOGGED_OUT` est supprimée.
- L'utilisateur n'est pas connecté : le contenu `LOGGED_OUT` est conservé, la section `LOGGED_IN` est supprimée.

La vérification répond vrai uniquement lorsqu'une session existe et que la session contient le nom de connexion d'un utilisateur activé, avec des protections contre l'injection GET/POST sur la clé de session. Sans session, elle répond faux.

Les deux sections de commentaire se résolvent dans la passe de remplacement du cœur. La forme entre crochets `[LOGGED_IN]…[/LOGGED_IN]` — conserve le contenu pendant la connexion, sémantique de garde standard sinon — est fournie comme script de rendu facultatif du frontend dans le dossier de scripts désactivés et nécessite l'activation de ce script.

Une déconnexion frontend réussie passe par la valeur GET ou POST `feLogout` ; les liens de déconnexion pointent donc vers la page courante étendue de `feLogout`.

## PERMIT_ACCESS et niveaux protégés {/* #permit_access-and-protected-levels */}

Un niveau de structure avec l'indicateur « registered only » verrouille chaque niveau en dessous. L'indicateur parcourt le chemin de niveau de la requête courante ; une correspondance met `PERMIT_ACCESS` à faux. Lorsqu'il est faux et qu'aucun utilisateur du frontend n'est connecté :

1. L'URL courante est stockée dans la session pour le retour.
2. La requête redirige avec HTTP 401 vers l'URL du formulaire de connexion — le champ fe-login URL du modèle lorsqu'il est défini (un `{SITE}` initial s'étend), sinon la valeur par défaut du modèle d'URL du formulaire de connexion.

Les parties de contenu portent leur propre indicateur de permission ; avec un utilisateur du frontend connecté, les parties de niveau de permission 2 deviennent visibles, sans connexion elles sont ignorées. La sélection d'articles respecte le même indicateur.

Le cookie remember-me est lu avant l'assemblage de la page, une connexion mémorisée s'applique donc sans nouveau POST.

## Partie de contenu Connexion frontend {/* #frontend-login-content-part */}

La partie de contenu intégrée **Connexion frontend** rend le formulaire de connexion standard depuis son modèle. Elle utilise les sections de modèle `LOGIN_FORM` (formulaire déconnecté) et `LOGIN_IS` (état connecté) plus les sections de profil et de rappel, et remplit :

| Champ | Valeur |
| ----- | ----- |
| `{LOGIN_URL}` et `{FORM_TARGET}` | URL d'action du formulaire ; après connexion, le lecteur revient à l'URL de redirection stockée ou à la page courante |
| `{LOGIN}` | nom de connexion courant à l'intérieur de la section connectée |
| `[REGISTER_PROFILE]` / `[MANAGE_PROFILE]` / `[REMINDER_FORM]` | liens lorsque la partie de contenu active l'inscription, la gestion du profil ou le rappel de mot de passe |

Le script d'exemple associé dans le dossier de scripts désactivés ajoute le balisage `{FE_USER_REGISTER}` et `{FE_USER_MANAGE}` pour un formulaire d'inscription personnalisé.

## Balises du script felogin {/* #felogin-script-tags */}

L'exemple de connexion fourni fonctionne avec deux scripts désactivés par défaut — copiez les scripts d'initialisation et de rendu depuis les dossiers de scripts désactivés vers les dossiers actifs. Les utilisateurs et mots de passe se trouvent dans le fichier INI de connexion ; les niveaux de connexion correspondent aux ID de niveaux de structure.

| Balise | Valeur |
| --- | ----- |
| `{FELOGIN}` | Formulaire complet de connexion ou de déconnexion issu du modèle de connexion ou de déconnexion. |
| `{FELOGIN_USER}` | Nom de connexion de l'utilisateur actuellement connecté, échappé pour HTML. |
| `{FELOGOUT_PREFIX}` / `{FELOGOUT_SUFFIX}` | HTML autour du nom d'utilisateur dans le lien de déconnexion, issu des paramètres de préfixe et de suffixe du lien de déconnexion. |
| `{FELOGIN_ERROR}` | Liste d'erreurs encadrée par les paramètres de préfixe et de suffixe d'erreur, vide en l'absence d'erreur. |
| `{FELOGIN_ACTION}` | Dans le modèle de connexion : action du formulaire pointant vers le niveau de connexion. |
| `{FELOGIN_LOGOUT_URL}` | Dans le modèle de déconnexion : URL de déconnexion avec la valeur GET `logout` configurée. |

Les balises de niveau de page (`{FELOGIN}`, `{FELOGIN_USER}`, `{FELOGOUT_PREFIX}`, `{FELOGOUT_SUFFIX}`, `{FELOGIN_ERROR}`) ne sont rendues que pendant que le script d'initialisation felogin est actif. Les marqueurs `@@Text@@` dans les modèles fournis se résolvent via la passe de langue.

Le lien de déconnexion felogin apparaît comme dernier niveau virtuel dans la navigation lorsque le paramètre de lien de déconnexion est défini dans le fichier INI ; les moteurs de rendu de navigation le prennent comme une entrée normale.

## Connexion au backend {/* #backend-login */}

Le formulaire de connexion du backend traite les éditeurs et les administrateurs. L'URL de redirection stockée s'applique plutôt à la partie de contenu de connexion frontend : après une connexion réussie, elle envoie le lecteur vers l'URL stockée (définie par la redirection `PERMIT_ACCESS`) ou de retour vers la page courante.

## Exemples {/* #examples */}

Afficher un lien de déconnexion uniquement pendant la connexion :

```html
<!--LOGGED_IN_START//--><a href="https://example.com/index.php?feLogout=1">Log out</a><!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//--><a href="{SITE}login">Log in</a><!--LOGGED_OUT_END//-->
```

Placer le formulaire felogin dans un modèle de mise en page :

```
{FELOGIN}
```

:::note
- Les balises `{LOGIN}`, `{LOGIN_REDIRECT_ELSE}` et `{PERMIT_ACCESS…}` de la documentation plus ancienne n'ont aucun gestionnaire dans phpwcms 2.x. Utilisez le balisage de section ci-dessus et le comportement `PERMIT_ACCESS`, ou un script de rendu du frontend.
- La redirection de connexion utilise HTTP 401 ; la redirection va vers l'URL fe-login du modèle ou la valeur par défaut de l'URL du formulaire de connexion.
:::

## Voir aussi {/* #see-also */}

- [Balises de site et de serveur](03-site.md)
- [Balises meta et d'en-tête](07-meta.md)
- [Fonctions et balises diverses](11-functions-misc.md)
