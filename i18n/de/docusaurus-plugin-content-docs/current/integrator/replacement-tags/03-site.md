---
title: Website- und Server-Tags
description: Löst Installations-URLs, Template-Pfade, Anfragewerte und Ausgaben von Bild-Helfern auf.
sidebar_position: 3
---

# Website- und Server-Tags

Diese Tags stehen für installationsweite Pfade und Anfragewerte. Sie funktionieren überall, wo der Replacement-Durchlauf läuft — in Layout-Templates, Content-Part-Templates und Admin-Header-/Footer-Code.

## Syntax {/* #syntax */}
```
{SITE}
{TEMPLATE}
{PHPWCMS_URL}
{PHPWCMS_TEMPLATE}
{IP}
{PHPWCMS_RESIZE_IMAGE}
{LAZY_LOADING}
{RSSIMG}
```

Alle sind einfache Tags ohne Parameter.

## Tags {/* #tags */}
| Tag | Löst auf | Beschreibung |
| --- | ----------- | ----------- |
| `{SITE}` | Installations-URL | Absolute Installations-URL, protokollabhängig. Siehe [PHPWCMS_URL](#phpwcms_url). |
| `{TEMPLATE}` | Template-Pfad | URL-Pfad des aktuellen Template-Verzeichnisses, zum Beispiel `template/`. |
| `{PHPWCMS_URL}` | Installations-URL | Derselbe Wert wie `{SITE}`; siehe [PHPWCMS_URL](#phpwcms_url). |
| `{PHPWCMS_TEMPLATE}` | Template-Pfad | Derselbe Wert wie `{TEMPLATE}`. |
| `{IP}` | Besucher-IP | Client-IP, im DSGVO-Modus anonymisiert. Siehe [DSGVO-Modus](#gdpr-mode). |
| `{PHPWCMS_RESIZE_IMAGE}` | Bild-Resize-Pfad | `img/cmsimage.php` oder, wenn URL-Rewriting aktiviert ist, `im`. |
| `{LAZY_LOADING}` | Attribut-String für loading | `loading="…" decoding="async"` aus dem Konfigurationswert `lazy_loading` (`lazy`, `eager` oder `auto`, Standard `lazy`); leer, wenn deaktiviert. Content Parts hängen ihn an ihre `img`-Tags an. |
| `{RSSIMG}` | RSS-Icon-Markup | Wert des Template-Standardwerts für das RSS-Bild, ein Inline-SVG-Feed-Icon. |

`{RSSIMG}` gehört zur [RSS-Gruppe](10-rss.md) und wird hier nur der Vollständigkeit halber aufgeführt.

## Beispiele {/* #examples */}
`{SITE}` und `{TEMPLATE}` werden zweimal ersetzt, damit sowohl die fertige Seite als auch die Text-Markup-Ebene sie sehen:

- Im Haupt-Replacement-Durchlauf, bevor die Navigation gerendert wird.
- Innerhalb der Text-Markup-Ebene, nachdem der Text der Content Parts geparst wurde, sodass auch ein `{SITE}` innerhalb von Artikeltext aufgelöst wird.

```html
<!-- template source -->
<a href="{SITE}page.html"><img src="{TEMPLATE}img/logo.png" alt="" /></a>

<!-- output -->
<a href="https://example.com/page.html"><img src="template/img/logo.png" alt="" /></a>
```

`{LAZY_LOADING}` läuft als einzelner Durchlauf am Ende der Replacement-Kaskade, weil Content Parts es beim Rendern in Bild-Tags einbetten.

## PHPWCMS_URL {/* #phpwcms_url */}
`{SITE}` und `{PHPWCMS_URL}` tragen denselben Wert, laufen aber in unterschiedlichen Phasen:

| Tag | Verwendet in | Läuft für |
| --- | ------- | -------- |
| `{SITE}` | Seitenausgabe und Text-Markup-Ebene | jede Frontend-Anfrage |
| `{PHPWCMS_URL}` | globaler Replacement-Durchlauf | Newsletter-Mailtext und Frontend-Bestätigungsausgabe |

Verwenden Sie `{PHPWCMS_URL}` in Templates, die sowohl an den Browser als auch in Mailtext ausgeliefert werden, zum Beispiel ein Newsletter-Bestätigungstemplate. Andernfalls verwenden Sie `{SITE}`.

## DSGVO-Modus {/* #gdpr-mode */}
Wenn der DSGVO-Modus in der Konfigurationsdatei aktiviert ist, gibt `{IP}` eine anonymisierte Adresse zurück — die zweite Hälfte der Adresse wird genullt (IPv4 im Stil `76.97.0.0`) — statt der rohen Client-Adresse. Das Tag wird nur im globalen Replacement-Durchlauf aufgelöst, daher ist es in Newsletter-Mailtext und in der Frontend-Bestätigung verfügbar, nicht in der Haupt-Seitenausgabe.

## Tags die in 2.x nicht vorhanden sind {/* #tags-not-present-in-2x */}
Ältere Versionen und Dokumentationen von Drittanbietern nennen zusätzliche Website-Tags, die nicht mehr existieren. Verwenden Sie sie nicht; die Tabelle zeigt, was sie ersetzt hat:

| Entferntes Tag | Ersatz |
| ----------- | ----------- |
| `{SITE_NAME}`, `{SITE_LEVELKEY}`, `{SITE_LINK_*}` | einfacher Template-Text; Ebenennamen stammen aus der Struktur, die Navigation aus [NAV_LIST_UL](02-nav-list-ul.md) |
| `{PHPWCMS_ROOT}` | nicht als Replacement Tag verfügbar |
| `{PHPWCMS_USER_IP}`, `{USER_AGENT}`, `{HTTP_DNT}` | nicht verarbeitet; verwenden Sie Gerätebedingungen `<!--if:…-->` oder ein Frontend-Render-Skript |
| `{PHPWCMS_DOMAIN}` | nicht verarbeitet |

## Siehe auch {/* #see-also */}
- [Meta- und Head-Tags](07-meta.md)
- [Login-Funktionen](09-login-functions.md)
- [RSS](10-rss.md)
- [Funktionen und sonstige Tags](11-functions-misc.md)
