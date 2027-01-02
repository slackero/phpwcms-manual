---
title: Bibliothèques tierces
description: Bibliothèques open source, frameworks et ressources clientes intégrés à phpwcms, avec leurs licences et la page About du backend.
sidebar_position: 9
---

# Bibliothèques tierces

phpwcms repose sur des bibliothèques open source. Les principaux paquets sont listés ici ; les textes de licence complets sont fournis avec leurs fichiers, la page **About** du backend répertorie les remerciements et le README du dépôt reprend cette liste.

La page **About** du backend à l'adresse `phpwcms.php?do=about` affiche la version installée, la date de version, la révision et les crédits des bibliothèques intégrées.

## Paquets backend et PHP {/* #backend-and-php-packages */}
| Bibliothèque | Fonction | Licence |
| --- | --- | --- |
| AntiXSS | Filtrage XSS pour le HTML fourni par les utilisateurs | MIT |
| CommonMark | Analyseur Markdown | BSD-3-Clause |
| Guzzle | Client HTTP et implémentation PSR-7 | MIT |
| HTML Purifier | Filtre et nettoieur HTML conforme aux standards | LGPL-2.1+ |
| Html2Text | Convertit le HTML en texte brut | GPL-2.0+ |
| IDNA Convert | Encodeur/décodeur de noms de domaine internationalisés | LGPL-2.1+ |
| MediaWiki Components | Classes de lecture IPTC et SVG | GPL-2.0 |
| mPDF | Moteur d'export PDF facultatif pour `?print=2` (`enable_pdf = 1`) ; Composer ou `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client and Microsoft Entra ID provider | Client OAuth 2.0 avec fournisseurs Google et Entra ID pour les comptes de messagerie | MIT |
| PHPMailer | Création et transport d'e-mails avec prise en charge de XOAUTH2 | LGPL-2.1 |
| PhpSpreadsheet | Lecture et écriture de feuilles de calcul | MIT |
| Portable UTF-8 | Conversion de jeux de caractères, validation UTF-8 et génération de slugs | MIT / Apache-2.0 |
| Google2FA and BaconQrCode | Authentification à deux facteurs (TOTP) et génération de codes QR | MIT / BSD-2-Clause |
| SimplePie | Analyseur de flux RSS et Atom | BSD-3-Clause |
| SVG Sanitize | Nettoyage et assainissement SVG | GPL-2.0+ |
| Symfony Polyfills | Compatibilité PHP 8 et polyfill `strftime()` | MIT |
| Textile Parser | Analyseur de balisage Textile | BSD-3-Clause |
| UniversalFeedCreator | Génération de flux RSS, Atom et OPML | LGPL-2.1+ |
| ZipStream-PHP | Générateur d'archives zip en diffusion continue | MIT |

## Bibliothèques frontend et ressources clientes {/* #frontend-libraries-and-client-assets */}
| Bibliothèque | Fonction | Licence |
| --- | --- | --- |
| Ace Editor | Éditeur de code et de modèles dans le navigateur | BSD-3-Clause |
| Bootstrap 5 | Interface du backend et framework de l'ensemble de modèles `bootstrap-5` | MIT |
| Bootstrap Icons | Ensemble d'icônes SVG | MIT |
| CKEditor | Éditeur WYSIWYG hérité | GPL / LGPL / MPL |
| CookieConsent | Bandeau de consentement aux cookies | MIT |
| Day.js | Gestion internationalisée des dates | MIT |
| Dropzone | Téléversement de fichiers par glisser-déposer | MIT |
| exif-js | Lecteur de métadonnées EXIF côté client | MIT |
| Flag Icons | Icônes de drapeaux SVG pour le choix de la langue | MIT |
| Flatpickr | Sélecteur de date et d'heure | MIT |
| Font Awesome Free | Bibliothèque d'icônes vectorielles | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Visionneuse d'images et de médias | MIT |
| jQuery | Bibliothèque JavaScript de base | MIT |
| SimpleGMaps | Intégration Google Maps | MIT |
| SortableJS | Listes réordonnables par glisser-déposer | MIT |
| Splide | Diaporama et carrousel | MIT |
| SWFObject | Aide à l'intégration Flash pour les parties de contenu héritées | MIT |
| TinyMCE | Éditeur WYSIWYG de texte enrichi par défaut | MIT |
| Tom Select | Contrôle de sélection avec saisie semi-automatique | Apache-2.0 |
| Video.js | Lecteur vidéo HTML5 | Apache-2.0 |

## Frameworks des ensembles de modèles {/* #template-set-frameworks */}
Les ensembles de modèles incluent leurs fichiers de framework et de licence sous `template/sets/<slug>/vendor/`. Voir [Ensembles de modèles](../integrator/templates/03-template-sets.md) pour la liste des ensembles et leurs licences.

## Voir aussi {/* #see-also */}
- [Installer phpwcms](01-install.md)
- [Ensembles de modèles](../integrator/templates/03-template-sets.md)
- [Arborescence des répertoires](08-directory-structure.md)
