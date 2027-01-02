---
title: "Bibliotheken von Drittanbietern"
description: "Open-Source-Bibliotheken, Frameworks und Client-Assets, die mit phpwcms gebündelt sind, mit ihren Lizenzen und der Backend-Seite About."
sidebar_position: 9
---

# Bibliotheken von Drittanbietern

phpwcms baut auf Open-Source-Bibliotheken auf. Die wichtigsten Pakete sind hier aufgeführt; die vollständigen Lizenztexte werden mit ihren Dateien ausgeliefert, die Backend-Seite **About** listet die Danksagungen auf, und die README des Repositorys spiegelt diese Liste wider.

Die Backend-Seite **About** unter `phpwcms.php?do=about` zeigt die installierte Version, das Veröffentlichungsdatum, die Revision und die Credits der gebündelten Bibliotheken.

## Backend- und PHP-Pakete {/* #backend-and-php-packages */}
| Bibliothek | Zweck | Lizenz |
| --- | --- | --- |
| AntiXSS | XSS-Filterung für HTML aus Benutzereingaben | MIT |
| CommonMark | Markdown-Parser | BSD-3-Clause |
| Guzzle | HTTP-Client und PSR-7-Implementierung | MIT |
| HTML Purifier | Standardskonformer HTML-Filter und -Bereiniger | LGPL-2.1+ |
| Html2Text | Wandelt HTML in einfachen Text um | GPL-2.0+ |
| IDNA Convert | Kodierer/Dekodierer für internationalisierte Domainnamen | LGPL-2.1+ |
| MediaWiki Components | IPTC- und SVG-Reader-Klassen | GPL-2.0 |
| mPDF | Optionales PDF-Export-Backend für `?print=2` (`enable_pdf = 1`); Composer oder `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client und Microsoft Entra ID provider | OAuth-2.0-Client mit Google- und Entra-ID-Providern für Mailkonten | MIT |
| PHPMailer | E-Mail-Erstellung und -Transport mit XOAUTH2-Unterstützung | LGPL-2.1 |
| PhpSpreadsheet | Lesen und Schreiben von Tabellendateien | MIT |
| Portable UTF-8 | Zeichensatzumwandlung, UTF-8-Validierung und Slug-Erzeugung | MIT / Apache-2.0 |
| Google2FA und BaconQrCode | Zwei-Faktor-Authentifizierung (TOTP) und QR-Code-Erzeugung | MIT / BSD-2-Clause |
| SimplePie | RSS- und Atom-Feed-Parser | BSD-3-Clause |
| SVG Sanitize | SVG-Bereinigung und -Sanitisierung | GPL-2.0+ |
| Symfony Polyfills | PHP-8-Kompatibilität und `strftime()`-Polyfill | MIT |
| Textile Parser | Textile-Markup-Parser | BSD-3-Clause |
| UniversalFeedCreator | Feed-Erzeugung für RSS, Atom und OPML | LGPL-2.1+ |
| ZipStream-PHP | Streaming-Zip-Archiv-Generator | MIT |

## Frontend-Bibliotheken und Client-Assets {/* #frontend-libraries-and-client-assets */}
| Bibliothek | Zweck | Lizenz |
| --- | --- | --- |
| Ace Editor | Code- und Template-Editor im Browser | BSD-3-Clause |
| Bootstrap 5 | Backend-UI und Framework des Template-Sets `bootstrap-5` | MIT |
| Bootstrap Icons | SVG-Icon-Set | MIT |
| CKEditor | Veralteter WYSIWYG-Editor | GPL / LGPL / MPL |
| CookieConsent | Cookie-Einwilligungsbanner | MIT |
| Day.js | Internationalisierte Datumsbehandlung | MIT |
| Dropzone | Drag-and-drop-Dateiupload | MIT |
| exif-js | Clientseitiger EXIF-Metadatenleser | MIT |
| Flag Icons | SVG-Flaggenicons für die Sprachauswahl | MIT |
| Flatpickr | Datums- und Zeitauswahl | MIT |
| Font Awesome Free | Vektor-Icon-Bibliothek | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Lightbox für Bilder und Medien | MIT |
| jQuery | JavaScript-Kernbibliothek | MIT |
| SimpleGMaps | Google-Maps-Integration | MIT |
| SortableJS | Neu sortierbare Drag-and-drop-Listen | MIT |
| Splide | Slider und Karussell | MIT |
| SWFObject | Flash-Einbettungshilfe für veraltete Content Parts | MIT |
| TinyMCE | Standardmäßiger Rich-Text-WYSIWYG-Editor | MIT |
| Tom Select | Auswahlsteuerelement mit Autovervollständigung | Apache-2.0 |
| Video.js | HTML5-Videoplayer | Apache-2.0 |

## Template-Set-Frameworks {/* #template-set-frameworks */}
Template-Sets bündeln ihre Framework-Dateien und Lizenzdateien unter `template/sets/<slug>/vendor/`. Siehe [Template-Sets](../integrator/templates/03-template-sets.md) für die Liste der Sets und ihrer Lizenzen.

## Siehe auch {/* #see-also */}
- [phpwcms installieren](01-install.md)
- [Template-Sets](../integrator/templates/03-template-sets.md)
- [Verzeichnisstruktur](08-directory-structure.md)
