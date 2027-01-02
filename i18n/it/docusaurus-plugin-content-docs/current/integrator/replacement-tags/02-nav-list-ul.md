---
title: NAV_LIST_UL
description: Renderizza l'albero dei livelli della struttura come navigazione ul/li con varianti ripiegate, Bootstrap e menu articoli.
sidebar_position: 2
---

# NAV_LIST_UL

`{NAV_LIST_UL}` è il tag di sostituzione principale per la navigazione. Renderizza l'albero dei livelli della struttura come markup `ul/li`. Funziona allo stesso modo nei template di layout, nei template dei content part e nel codice di header/footer di amministrazione; puoi inserirlo tutte le volte che serve.

## Sintassi {/* #syntax */}

```
{NAV_LIST_UL: menu_type, start_id, max_depth, class_path, class_active, ul_id_name, wrap_ul_div, wrap_link_text, articlemenu}
```

Tutti i parametri sono separati da virgole. I parametri finali non impostati possono essere lasciati vuoti (`,,`). Non racchiudere nomi di classe o valori tra graffe.

## Parametri {/* #parameters */}

| # | Nome | Predefinito | Descrizione |
| - | ---- | ------- | ----------- |
| 1 | `menu_type` | *(vuoto)* | Variante di output, vedi la tabella dei tipi di menu sotto. |
| 2 | `start_id` | `0` | ID del livello della struttura da cui partire; `0` = radice. |
| 3 | `max_depth` | `0` | Profondità massima dei livelli; `0` = tutti i livelli. |
| 4 | `class_path` | *(vuoto)* | Classi del percorso attivo e dell'elenco, separate da `\|`: il primo valore è la classe del percorso attivo e dell'`<li>` attivo, i valori successivi sono le classi `<ul>` per profondità (`active-path\|ul_class_level1\|ul_class_level2\|…`). |
| 5 | `class_active` | *(vuoto)* | Classi attive, separate da `\|`: il primo valore sull'`<li>` attivo, il secondo sull'`<a>` attivo (`class_active_li\|class_active_a`). |
| 6 | `ul_id_name` | *(vuoto)* | Prefisso per gli ID degli elementi: ogni elenco riceve `id="<name>_<level_id>"`, ogni voce `id="li_<name>_<key>"`. |
| 7 | `wrap_ul_div` | `0` | `0` disattivato, `1` `<div>`, `2` `<div id="ul_div_…">`, `3` `<div class="nav-level-0">` (prefisso di classe predefinito `nav-level-` più profondità). I valori sopra 3 ripiegano su `2`, i valori sotto 0 su `0`. |
| 8 | `wrap_link_text` | *(vuoto)* | Contenitore del testo del link: `prefix\|suffix` attorno al testo all'interno dell'elemento `<a>`. |
| 9 | `articlemenu` | *(vuoto)* | Opzioni dell'elenco articoli, rilevanti solo per i tipi di menu articoli — vedi sotto. |

## Tipi di menu {/* #menu-types */}

| Tipo | Comportamento |
| ---- | -------- |
| *(vuoto)* | Menu completo semplice, tutti i livelli aperti. |
| `A` | Include i titoli degli articoli di ogni livello come voci di menu. |
| `AH` | `A`, ma salta il primo articolo (evita di duplicare il link del livello superiore). |
| `B` | Markup `<li class="dropdown">` compatibile con dropdown Bootstrap. |
| `BA` / `BAH` | Bootstrap più articoli, facoltativamente con il primo articolo nascosto. |
| `P` | Renderizza anche un link al livello superiore. |
| `PB` | Link al livello superiore più markup dropdown Bootstrap. |
| `PA` / `PBA` / `PBAH` | Varianti con livello superiore dei tipi articoli. |
| `F` | Ripiegato: si apre solo il percorso attivo. |
| `FA` / `FAH` / `FP` / `FPA` / `FPAH` | Varianti combinate ripiegate (ripiegamento più articoli o link al livello superiore). |
| `HCSS` / `HCSSP` | Menu CSS orizzontale di esempio, facoltativamente con link al livello superiore. |
| `VCSS` / `VCSSP` | Menu CSS verticale di esempio, facoltativamente con link al livello superiore. |

`HCSS`, `HCSSP`, `VCSS` e `VCSSP` emettono un'impalcatura di contorno `<div class="hcss_menu">`, `<div class="hcssp_menu">`, `<div class="vcss_menu">` o `<div class="vcssp_menu">` (tipo in minuscolo più `_menu`) pensata come punto di partenza per il tuo CSS.

## Opzioni del menu articoli {/* #article-menu-options */}

Il 9° parametro è usato solo dai tipi che contengono `A`. È separato da barre verticali, con sotto-valori separati da due punti. La composizione illustrativa sotto mostra tutti gli slot in un tag:

```
{NAV_LIST_UL:FAH,0,3,,nav-active,menu,2,|,0|300x80x1|description:40|inside|<span class="menu-desc">[%TEXT%]</span>}
```

| Slot | Valori | Scopo |
| ---- | ------ | ------- |
| 1 | profondità di inizio intera | Il menu articoli viene renderizzato da questa profondità di ricorsione in poi; vuoto o `0` renderizza a ogni profondità. |
| 2 | `W×H[×1]` | Dimensione dell'immagine di riepilogo dell'articolo; il `×1` finale abilita il ritaglio. |
| 3 | `description[:N]`, `menutitle[:N]`, `teaser[:N]`, `teaser:HTML` | Fonte del testo: descrizione del riepilogo, menutitle dell'articolo o testo del teaser; il testo del link ripiega sul titolo dell'articolo quando non è impostato alcun menutitle. `N` positivo = limite di parole, `N` negativo = limite di caratteri. |
| 4 | `inside` | Renderizza lo span del riepilogo all'interno del link invece che dopo. |
| 5 | HTML | Template di contorno personalizzato per il riepilogo con segnaposto `[%IMAGE%]`, `[%IMAGE_NAME%]` e `[%TEXT%]`; predefinito `<span class="amenu-extended">…</span>`. |

## Output {/* #output */}

Il renderer produce elementi `<ul>` annidati, una classe per profondità (denominazione `nav-level-<depth>` quando `wrap_ul_div` è `3`), con il percorso attivo contrassegnato dalle classi dei parametri 4 e 5. Le voci degli articoli riutilizzano l'immagine di riepilogo e il testo del teaser configurati nelle opzioni del menu articoli.

Uso tipico in un template di layout:

```html
<nav>{NAV_LIST_UL:F,0,2,active-path,active,mainnav,1,|}</nav>
```

## Esempi {/* #examples */}

Menu completo aperto che parte dalla radice, due livelli di profondità:

```
{NAV_LIST_UL:,0,2}
```

Menu ripiegato con classe del percorso attivo e classe del link attivo:

```
{NAV_LIST_UL:F,0,0,active-path,active,mainnav,1}
```

Dropdown Bootstrap con titoli degli articoli e immagini di riepilogo:

```
{NAV_LIST_UL:BAH,0,2,,active,,2,|,0|120x90|description:60|inside|<span class="menu-desc">[%TEXT%]</span>}
```

:::warning
I tag di navigazione deprecati — `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_TABLE_SIMPLE}` e `{NAV_TABLE_COLUMN}` — esistono ancora ma vengono renderizzati solo quando la modalità deprecata è abilitata nel file di configurazione. Non usarli nei nuovi template.
:::

:::note
Il link di disconnessione di felogin compare come ultimo livello virtuale nella navigazione quando il link di disconnessione è configurato nel file INI del login; il renderer della navigazione lo rileva come voce normale.
:::

## Vedi anche {/* #see-also */}

- [Panoramica dei tag di sostituzione](01-overview.md)
- [Tag di sito e server](03-site.md)
- [Tag di funzioni e varie](11-functions-misc.md)
- [Tag di layout](../layout-tags/01-layout-tags.md)
