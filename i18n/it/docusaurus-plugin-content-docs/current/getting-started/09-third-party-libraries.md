---
title: Librerie di terze parti
description: Librerie open source, framework e asset client inclusi in phpwcms, con le rispettive licenze e la pagina About del backend.
sidebar_position: 9
---

# Librerie di terze parti

phpwcms si basa su librerie open source. I pacchetti principali sono elencati qui; i testi completi delle licenze sono forniti con i rispettivi file, la pagina **About** del backend elenca i ringraziamenti e il README del repository riporta questo stesso elenco.

La pagina **About** del backend in `phpwcms.php?do=about` mostra la versione installata, la data di rilascio, la revisione e i crediti delle librerie incluse.

## Pacchetti backend e PHP {/* #backend-and-php-packages */}
| Libreria | Scopo | Licenza |
| --- | --- | --- |
| AntiXSS | Filtro XSS per HTML fornito dall'utente | MIT |
| CommonMark | Parser Markdown | BSD-3-Clause |
| Guzzle | Client HTTP e implementazione PSR-7 | MIT |
| HTML Purifier | Filtro e purificatore HTML conforme agli standard | LGPL-2.1+ |
| Html2Text | Converte HTML in testo semplice | GPL-2.0+ |
| IDNA Convert | Codificatore/decodificatore di nomi di dominio internazionalizzati | LGPL-2.1+ |
| MediaWiki Components | Classi di lettura IPTC e SVG | GPL-2.0 |
| mPDF | Backend opzionale di esportazione PDF per `?print=2` (`enable_pdf = 1`); Composer o `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client e provider Microsoft Entra ID | Client OAuth 2.0 con provider Google ed Entra ID per account mail | MIT |
| PHPMailer | Creazione e trasporto email con supporto XOAUTH2 | LGPL-2.1 |
| PhpSpreadsheet | Lettura e scrittura di file di fogli di calcolo | MIT |
| Portable UTF-8 | Conversione di set di caratteri, validazione UTF-8 e generazione di slug | MIT / Apache-2.0 |
| Google2FA e BaconQrCode | Autenticazione a due fattori (TOTP) e generazione di codici QR | MIT / BSD-2-Clause |
| SimplePie | Parser di feed RSS e Atom | BSD-3-Clause |
| SVG Sanitize | Pulizia e sanificazione di SVG | GPL-2.0+ |
| Symfony Polyfills | Compatibilità PHP 8 e polyfill `strftime()` | MIT |
| Textile Parser | Parser di markup Textile | BSD-3-Clause |
| UniversalFeedCreator | Generazione di feed RSS, Atom e OPML | LGPL-2.1+ |
| ZipStream-PHP | Generatore di archivi zip in streaming | MIT |

## Librerie frontend e asset client {/* #frontend-libraries-and-client-assets */}
| Libreria | Scopo | Licenza |
| --- | --- | --- |
| Ace Editor | Editor di codice e template nel browser | BSD-3-Clause |
| Bootstrap 5 | UI del backend e framework del set di template `bootstrap-5` | MIT |
| Bootstrap Icons | Set di icone SVG | MIT |
| CKEditor | Editor WYSIWYG legacy | GPL / LGPL / MPL |
| CookieConsent | Banner di consenso ai cookie | MIT |
| Day.js | Gestione delle date internazionalizzata | MIT |
| Dropzone | Caricamento file con trascinamento | MIT |
| exif-js | Lettore lato client di metadati EXIF | MIT |
| Flag Icons | Icone SVG di bandiere per la selezione della lingua | MIT |
| Flatpickr | Selettore di data e ora | MIT |
| Font Awesome Free | Libreria di icone vettoriali | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Lightbox per immagini e media | MIT |
| jQuery | Libreria JavaScript principale | MIT |
| SimpleGMaps | Integrazione Google Maps | MIT |
| SortableJS | Elenchi riordinabili con trascinamento | MIT |
| Splide | Slider e carosello | MIT |
| SWFObject | Helper di incorporamento Flash per content part legacy | MIT |
| TinyMCE | Editor WYSIWYG predefinito per testo formattato | MIT |
| Tom Select | Controllo di selezione con completamento automatico | Apache-2.0 |
| Video.js | Lettore video HTML5 | Apache-2.0 |

## Framework dei set di template {/* #template-set-frameworks */}
I set di template includono i file del framework e delle licenze in `template/sets/<slug>/vendor/`. Vedi [Set di template](../integrator/templates/03-template-sets.md) per l'elenco dei set e le relative licenze.

## Vedi anche {/* #see-also */}
- [Installare phpwcms](01-install.md)
- [Set di template](../integrator/templates/03-template-sets.md)
- [Struttura delle directory](08-directory-structure.md)
