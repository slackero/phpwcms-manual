---
title: Third-party libraries
description: Open-source libraries, frameworks and client assets bundled with phpwcms, with their licenses and the backend About page.
sidebar_position: 9
---

# Third-party libraries

phpwcms builds on open-source libraries. The main packages are listed here; the complete license texts ship with their files, the backend **About** page lists the acknowledgements, and the repository README mirrors this list.

The backend **About** page at `phpwcms.php?do=about` shows the installed version, release date, revision and the bundled library credits.

## Backend and PHP packages

| Library | Purpose | License |
| --- | --- | --- |
| AntiXSS | XSS filtering for user supplied HTML | MIT |
| CommonMark | Markdown parser | BSD-3-Clause |
| Guzzle | HTTP client and PSR-7 implementation | MIT |
| HTML Purifier | Standards-compliant HTML filter and purifier | LGPL-2.1+ |
| Html2Text | Converts HTML into plain text | GPL-2.0+ |
| IDNA Convert | Internationalized domain name encoder/decoder | LGPL-2.1+ |
| MediaWiki Components | IPTC and SVG reader classes | GPL-2.0 |
| mPDF | Optional PDF export backend for `?print=2` (`enable_pdf = 1`); Composer or `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client and Microsoft Entra ID provider | OAuth 2.0 client with Google and Entra ID providers for mail accounts | MIT |
| PHPMailer | Email creation and transport with XOAUTH2 support | LGPL-2.1 |
| PhpSpreadsheet | Reading and writing spreadsheet files | MIT |
| Portable UTF-8 | Charset conversion, UTF-8 validation and slug generation | MIT / Apache-2.0 |
| Google2FA and BaconQrCode | Two-factor authentication (TOTP) and QR code generation | MIT / BSD-2-Clause |
| SimplePie | RSS and Atom feed parser | BSD-3-Clause |
| SVG Sanitize | SVG cleaning and sanitization | GPL-2.0+ |
| Symfony Polyfills | PHP 8 compatibility and `strftime()` polyfill | MIT |
| Textile Parser | Textile markup parser | BSD-3-Clause |
| UniversalFeedCreator | Feed generation for RSS, Atom and OPML | LGPL-2.1+ |
| ZipStream-PHP | Streaming zip archive generator | MIT |

## Frontend libraries and client assets

| Library | Purpose | License |
| --- | --- | --- |
| Ace Editor | In-browser code and template editor | BSD-3-Clause |
| Bootstrap 5 | Backend UI and `bootstrap-5` template set framework | MIT |
| Bootstrap Icons | SVG icon set | MIT |
| CKEditor | Legacy WYSIWYG editor | GPL / LGPL / MPL |
| CookieConsent | Cookie consent banner | MIT |
| Day.js | Internationalized date handling | MIT |
| Dropzone | Drag-and-drop file upload | MIT |
| exif-js | Client-side EXIF metadata reader | MIT |
| Flag Icons | SVG flag icons for language selection | MIT |
| Flatpickr | Date and time picker | MIT |
| Font Awesome Free | Vector icon library | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Image and media lightbox | MIT |
| jQuery | Core JavaScript library | MIT |
| SimpleGMaps | Google Maps integration | MIT |
| SortableJS | Reorderable drag-and-drop lists | MIT |
| Splide | Slider and carousel | MIT |
| SWFObject | Flash embedding helper for legacy content parts | MIT |
| TinyMCE | Default rich-text WYSIWYG editor | MIT |
| Tom Select | Select control with autocomplete | Apache-2.0 |
| Video.js | HTML5 video player | Apache-2.0 |

## Template set frameworks

Template sets vendor their framework files and license files under `template/sets/<slug>/vendor/`. See [Template sets](../integrator/templates/03-template-sets.md) for the list of sets and their licenses.

## See also

- [Install phpwcms](01-install.md)
- [Template sets](../integrator/templates/03-template-sets.md)
- [Directory structure](08-directory-structure.md)
