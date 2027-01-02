---
title: Layout pagina
description: Crea e modifica page layout che controllano come vengono composti i blocchi header, main, left, right e footer nel frontend.
sidebar_position: 2
---

# Layout pagina

Un page layout controlla come il frontend compone i blocchi di una pagina. Memorizza la modalità di rendering, lo stile delle colonne e larghezza, colore, sfondo e classe di ogni blocco.

![Elenco dei page layout nel backend di phpwcms](/img/manual/it/layout-templates/01-page-layout.webp)

## Aprire l'elenco dei page layout {/* #open-the-page-layout-list */}

1. Nel backend, apri **Design** → **Aspetto della pagina**.
2. L'elenco mostra i page layout esistenti. Un'installazione standard include **Default Pagelayout (Default)**.
3. Fai clic su **Crea nuovo layout pagina** per aggiungere un layout oppure sul nome di un layout per modificarlo.

## Creare un page layout {/* #create-a-page-layout */}

1. Fai clic su **Crea nuovo layout pagina**.
2. Inserisci un **Nome layout**.
3. Seleziona la modalità **Rendering**: **Tabella**, **CSS div** o **Personalizzato**.
4. Seleziona lo stile delle colonne per il rendering table o div.
5. Seleziona il flag predefinito quando questo layout deve essere usato per i template di layout senza un page layout. Solo un page layout porta il flag predefinito.
6. Definisci blocchi personalizzati nel campo **Personalizzato** quando ti servono nomi di blocchi oltre i blocchi predefiniti.
7. Compila dimensioni, colori, sfondi e classi dei blocchi per i blocchi che usi.
8. Fai clic su **Modifica layout pagina**.

## Modalità di rendering {/* #rendering-modes */}

| Modalità | Comportamento |
| --- | --- |
| **Tabella** | Racchiude header, left, content, right e footer in una classica struttura a tabella |
| **CSS div** | Racchiude gli stessi blocchi in una struttura a colonne basata su div |
| **Personalizzato** | Usa i testi dei blocchi del template di layout così come scritti; il template di layout controlla il markup |

Le modalità table e div aggiungono i classici campi di pagina: allineamento, margini, sfondo, colori di testo e link, stile delle colonne e dimensioni dei blocchi. La modalità custom nasconde quei campi.

## Blocchi {/* #blocks */}

Tutti i page layout offrono i blocchi fissi header, main, left, right, footer, più top space, left space, right space e bottom space per le classiche modalità di rendering.

| Campo del blocco | Scopo |
| --- | --- |
| **Larghezza** / **Altezza** | Dimensione del blocco in pixel o percentuale |
| **Colore** | Colore di sfondo del blocco |
| **Sfondo (immagine)** | Immagine di sfondo del blocco |
| **Classe** | Classe CSS applicata al contenitore del blocco |
| **Intestazione** | Blocco header |
| **Fondo della pagina** | Blocco footer |
| **Principale** | Blocco del contenuto principale |
| **Sinistra** / **Destra** | Blocchi laterali |
| **Spazio a sinistra** / **Spazio a destra** | Blocchi distanziatori nelle classiche modalità di rendering |
| **Spazio in cima** / **Spazio in fondo** | Blocchi distanziatori superiore e inferiore nelle classiche modalità di rendering |

Gli stili classici delle colonne sono **Layout a 3 colonne**, **Layout a 2 colonne (colonna principale destra, colonna menu sinistra)**, **Layout a 2 colonne (colonna principale sinistra, colonna menu destra)** e **Layout a 1 colonna**.

## Blocchi personalizzati {/* #custom-blocks */}

Inserisci nomi di blocchi separati da virgole nel campo **Personalizzato** per creare blocchi aggiuntivi per i content part.

- I nomi dei blocchi sono convertiti in maiuscolo e gli spazi vengono normalizzati.
- Ogni nome è limitato a 20 caratteri.
- I nomi riservati `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` e `SYSTEM` vengono rifiutati.

Un content part assegnato a un blocco personalizzato viene renderizzato nel tag corrispondente, ad esempio `{SIDEBAR}`.

## Impostazioni del titolo della pagina {/* #page-title-settings */}

| Campo | Scopo |
| --- | --- |
| **Titolo della pagina** | Titolo di base usato quando nessun titolo di livello o articolo lo sovrascrive |
| **Aggiungi al titolo** | Ordine di titolo della pagina, nome del livello e nome dell'articolo nel titolo composto |
| **Interruzione** | Separatore tra le parti del titolo, predefinito spazio, barra verticale, spazio |

Il titolo viene composto automaticamente. Non esiste un tag di layout `{TITLE}`.

## Tag di layout nei page layout {/* #layout-template-tags-in-page-layouts */}

I testi dei blocchi del template di layout usano tag di layout. I principali sono:

| Tag | Contenuto |
| --- | --- |
| `{HEADER}` | Content part assegnati al blocco header |
| `{LEFT}` | Content part assegnati al blocco left |
| `{CONTENT}` | Pila dell'articolo renderizzata |
| `{RIGHT}` | Content part assegnati al blocco right |
| `{FOOTER}` | Content part assegnati al blocco footer |
| `{<CUSTOMBLOCK>}` | Content part assegnati a un blocco personalizzato |

Ogni blocco supporta anche le sezioni condizionali `[BLOCK]…[/BLOCK]` e `[BLOCK_ELSE]…[/BLOCK_ELSE]`.

Tag come `{CONTENT_LEFT}` o `{CONTENT_TOP}` non esistono. Usa invece i nomi semplici dei blocchi. Il riferimento completo dei tag è nella pagina [Tag di layout](../layout-tags/01-layout-tags.md).

## Esempio di testo di blocco {/* #example-block-text */}

```html
<header class="site-header">{HEADER}</header>
<div class="row">
  <aside class="col-3">{LEFT}</aside>
  <main class="col-9">{CONTENT}</main>
  <aside class="col-3">{RIGHT}</aside>
</div>
<footer class="site-footer">{FOOTER}</footer>
```

## Assegnare un page layout {/* #assign-a-page-layout */}

1. Apri **Design** → **Modelli**.
2. Modifica il template di layout che deve usare il page layout.
3. Seleziona il page layout nel campo **Layout**.
4. Salva il template.

Un template di layout memorizza un page layout. Più template di layout possono condividere lo stesso page layout.

## Vedi anche {/* #see-also */}

- [Sistema di template](01-template-system.md)
- [Set di template](03-template-sets.md)
- [Editor di template](../template-editor/01-template-editor.md)
- [Tag di layout](../layout-tags/01-layout-tags.md)
