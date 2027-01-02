---
title: Biblioteki zewnętrzne
description: Biblioteki open source, frameworki i zasoby klienckie dołączone do phpwcms, z ich licencjami i stroną About w backendzie.
sidebar_position: 9
---

# Biblioteki zewnętrzne

phpwcms opiera się na bibliotekach open source. Główne pakiety są wymienione tutaj; pełne teksty licencji są dostarczane z ich plikami, strona **About** w backendzie wymienia podziękowania, a README repozytorium powtarza tę listę.

Strona **About** w backendzie pod adresem `phpwcms.php?do=about` pokazuje zainstalowaną wersję, datę wydania, rewizję i informacje o dołączonych bibliotekach.

## Pakiety backendu i PHP {/* #backend-and-php-packages */}
| Biblioteka | Przeznaczenie | Licencja |
| --- | --- | --- |
| AntiXSS | Filtrowanie XSS dla HTML dostarczanego przez użytkownika | MIT |
| CommonMark | Parser Markdown | BSD-3-Clause |
| Guzzle | Klient HTTP i implementacja PSR-7 | MIT |
| HTML Purifier | Zgodny ze standardami filtr i oczyszczacz HTML | LGPL-2.1+ |
| Html2Text | Konwertuje HTML na zwykły tekst | GPL-2.0+ |
| IDNA Convert | Koder/dekoder międzynarodowych nazw domen | LGPL-2.1+ |
| MediaWiki Components | Klasy czytników IPTC i SVG | GPL-2.0 |
| mPDF | Opcjonalny backend eksportu PDF dla `?print=2` (`enable_pdf = 1`); Composer lub `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client i dostawca Microsoft Entra ID | Klient OAuth 2.0 z dostawcami Google i Entra ID dla kont pocztowych | MIT |
| PHPMailer | Tworzenie i transport poczty z obsługą XOAUTH2 | LGPL-2.1 |
| PhpSpreadsheet | Odczyt i zapis plików arkuszy kalkulacyjnych | MIT |
| Portable UTF-8 | Konwersja zestawów znaków, walidacja UTF-8 i generowanie slugów | MIT / Apache-2.0 |
| Google2FA i BaconQrCode | Uwierzytelnianie dwuskładnikowe (TOTP) i generowanie kodów QR | MIT / BSD-2-Clause |
| SimplePie | Parser kanałów RSS i Atom | BSD-3-Clause |
| SVG Sanitize | Czyszczenie i sanityzacja SVG | GPL-2.0+ |
| Symfony Polyfills | Zgodność z PHP 8 i polyfill `strftime()` | MIT |
| Textile Parser | Parser znaczników Textile | BSD-3-Clause |
| UniversalFeedCreator | Generowanie kanałów RSS, Atom i OPML | LGPL-2.1+ |
| ZipStream-PHP | Generator strumieniowych archiwów zip | MIT |

## Biblioteki frontendu i zasoby klienckie {/* #frontend-libraries-and-client-assets */}
| Biblioteka | Przeznaczenie | Licencja |
| --- | --- | --- |
| Ace Editor | Edytor kodu i szablonów w przeglądarce | BSD-3-Clause |
| Bootstrap 5 | Interfejs backendu i framework zestawu szablonów `bootstrap-5` | MIT |
| Bootstrap Icons | Zestaw ikon SVG | MIT |
| CKEditor | Starszy edytor WYSIWYG | GPL / LGPL / MPL |
| CookieConsent | Baner zgody na pliki cookie | MIT |
| Day.js | Obsługa dat z uwzględnieniem języka | MIT |
| Dropzone | Przesyłanie plików metodą przeciągnij i upuść | MIT |
| exif-js | Czytnik metadanych EXIF po stronie klienta | MIT |
| Flag Icons | Ikony flag SVG do wyboru języka | MIT |
| Flatpickr | Wybór daty i czasu | MIT |
| Font Awesome Free | Biblioteka ikon wektorowych | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Lightbox dla obrazów i mediów | MIT |
| jQuery | Podstawowa biblioteka JavaScript | MIT |
| SimpleGMaps | Integracja z Google Maps | MIT |
| SortableJS | Zmienialne kolejnością listy metodą przeciągnij i upuść | MIT |
| Splide | Suwak i karuzela | MIT |
| SWFObject | Pomocnik osadzania Flash dla starszych części treści | MIT |
| TinyMCE | Domyślny edytor WYSIWYG sformatowanego tekstu | MIT |
| Tom Select | Kontrolka wyboru z autouzupełnianiem | Apache-2.0 |
| Video.js | Odtwarzacz wideo HTML5 | Apache-2.0 |

## Frameworki zestawów szablonów {/* #template-set-frameworks */}
Zestawy szablonów dostarczają swoje pliki frameworków i pliki licencji w `template/sets/<slug>/vendor/`. Zobacz [Zestawy szablonów](../integrator/templates/03-template-sets.md), aby poznać listę zestawów i ich licencje.

## Zobacz także {/* #see-also */}
- [Instalacja phpwcms](01-install.md)
- [Zestawy szablonów](../integrator/templates/03-template-sets.md)
- [Struktura katalogów](08-directory-structure.md)
