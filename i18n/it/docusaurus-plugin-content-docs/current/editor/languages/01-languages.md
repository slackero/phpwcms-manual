---
title: Lingue
description: Imposta la lingua di livelli della struttura e articoli, scrivi contenuti multilingue e traduci testo con blocchi di lingua e token di traduzione.
sidebar_position: 1
---

# Lingue

Un sito web phpwcms può servire contenuti in più lingue. Assegni una lingua ai livelli della struttura e agli articoli, scrivi contenuti specifici per lingua con i blocchi di lingua e traduci testo ripetuto con i token di traduzione.

![Impostazione della lingua nel modulo del livello della struttura](/img/manual/it/languages/01-language-setting.webp)

## Lingua di livelli della struttura e articoli {/* #language-of-structure-levels-and-articles */}

1. Apri un livello della struttura o un articolo per la modifica.
2. Trova il campo **Lingua**. Compare quando il sito abilita più di una lingua.
3. Seleziona la lingua del livello o dell'articolo.
4. Collega la voce alla sua controparte nella lingua predefinita con il selettore: scegli un livello o un articolo della lingua predefinita.
5. Su un articolo, le traduzioni sorelle della voce collegata sono elencate come link sotto il campo.

La pagina indice è sempre nella lingua predefinita e non ha un'impostazione della lingua.

## Lingua del frontend {/* #frontend-language */}

La lingua attiva del frontend è determinata in questo ordine:

1. Il parametro URL `?lang=xx` passa il visitatore a quella lingua e memorizza la scelta nella sessione e in un cookie.
2. La lingua del livello della struttura, quando è abilitata la gestione della lingua dei contenuti.
3. La scelta memorizzata nella sessione.
4. La scelta memorizzata nel cookie.
5. La lingua che il browser invia nell'intestazione `Accept-Language`.
6. La lingua predefinita del sito.

Una lingua che non è nell'elenco delle lingue consentite ripiega sulla lingua predefinita. La forma a due lettere corrisponde a una forma completa: ad esempio, `en-gb` corrisponde a `en`.

## Reindirizzare i visitatori alla loro lingua {/* #redirect-visitors-to-their-language */}

Due script init forniti reindirizzano i visitatori a una pagina iniziale di lingua: `lang.init.php` per un dominio con un livello per lingua (`/de/`, `/en/`) e `lang_redirect.php` quando associ domini oppure desideri URL di home espliciti. Entrambi sono script init in `template/inc_script/frontend_init/disabled/`; sposta quello che ti serve di un livello più in alto per attivarlo. Vedi [Esempi di script frontend](../../tips/frontend-scripts.md) per le basi dell'attivazione.

### Un dominio, un livello per lingua {/* #one-domain-one-level-per-language */}

Usa `lang.init.php` quando ogni lingua è un livello di primo livello della struttura:

```
[-] Webroot (ID 0)
 |--- DE (level 1, structure ID 1, alias de)
 |--- EN (level 1, structure ID 2, alias en)
```

1. Crea un livello di primo livello per ogni lingua e imposta il suo alias, ad esempio `de` e `en`.
2. Copia `template/inc_script/frontend_init/disabled/lang.init.php` in `template/inc_script/frontend_init/lang.init.php`.
3. Modifica la mappa `$phpwcms['id_lang']` nello script in modo che ogni ID di struttura punti alla sua lingua:

   ```php
   $phpwcms['id_lang'] = [
       1 => 'de',
       2 => 'en',
   ];
   ```

4. Ricarica la radice del sito.

Quando un visitatore apre la radice o qualsiasi pagina esterna ai livelli di lingua, lo script legge l'intestazione `Accept-Language` del browser, prende le prime due lettere e reindirizza con HTTP 301 al livello di lingua corrispondente. Un visitatore con `de-DE` va al livello 1, uno con `en-US` al livello 2. Una lingua sconosciuta o mancante ripiega sulla lingua predefinita del sito.

Il reindirizzamento usa l'alias del livello e la forma di riscrittura impostata dalla configurazione: con `rewrite_ext = '/'` il visitatore arriva su `/de/` o `/en/`; con il predefinito `.html` su `/de.html` o `/en.html`; senza riscrittura URL su `index.php?de`. Un livello senza alias è raggiunto tramite `id=<structure ID>`.

Su un livello di lingua lo script imposta anche la lingua del documento e la lingua predefinita sulla lingua del livello e sposta la radice della navigazione su quel livello. Gli altri livelli mantengono la lingua predefinita del sito.

:::note
La richiesta alla radice viene sempre reindirizzata; la radice del sito non renderizza il proprio contenuto mentre `lang.init.php` è attivo. Collega la radice del sito ai livelli di lingua e lascia che lo script scelga l'ingresso.
:::

:::tip
Abilita solo un reindirizzamento per lingua del browser alla volta. `lang.init.php` e il rilevamento del browser in `lang_redirect.php` agiscono entrambi sulla richiesta alla radice e vengono caricati entrambi in ordine alfabetico.
:::

### Reindirizzamento per dominio con URL di home espliciti {/* #per-domain-redirect-with-explicit-home-urls */}

Usa `lang_redirect.php` quando ogni lingua ha il proprio dominio o quando le pagine iniziali di lingua richiedono URL completi che l'alias del livello non può esprimere:

1. Copia `template/inc_script/frontend_init/disabled/lang_redirect.php` in `template/inc_script/frontend_init/lang_redirect.php`.
2. Modifica `$_DOMAIN_REDIRECT` all'inizio dello script. Ogni voce associa un nome host all'ID di struttura di primo livello, alla sua lingua e all'URL completo della home:

   ```php
   $_DOMAIN_REDIRECT = [
       'example.com'   => ['ID' => 2, 'LANG' => 'EN', 'HOME_URL' => 'https://www.example.com/en/'],
       'example.de'    => ['ID' => 1, 'LANG' => 'DE', 'HOME_URL' => 'https://www.example.de/de/'],
   ];
   ```

3. Lascia `$_DOMAIN_DETECT_BROWSER_LANG = true` per reindirizzare le richieste alla radice in base alla lingua del browser. Con `false` lo script lascia invariate le richieste alla radice.
4. Ricarica i siti.

Lo script invia reindirizzamenti HTTP 301:

- Un visitatore su un livello di lingua il cui host non corrisponde alla voce del livello viene reindirizzato all'`HOME_URL` di quella voce.
- Un visitatore su un livello di lingua il cui ID di struttura non è elencato in `$_DOMAIN_REDIRECT` viene reindirizzato all'`HOME_URL` della prima voce, che funge da valore predefinito.
- Sulla radice, con il rilevamento del browser attivo, il visitatore viene reindirizzato all'`HOME_URL` il cui `LANG` corrisponde alla lingua del browser; una lingua sconosciuta usa la prima voce. Con il rilevamento disattivato la radice viene renderizzata normalmente.

I valori di `HOME_URL` sono liberi: puntali a `/de/`, `/en/`, a un sottodominio o a un dominio separato. Lo script esegue solo reindirizzamenti. Per impostare anche la lingua del sito dall'albero della struttura, abbinallo a `lang.init.php` (con `$_DOMAIN_DETECT_BROWSER_LANG = false` in modo che un solo script decida il reindirizzamento della radice).

### Domini diversi per lingua {/* #different-domains-per-language */}

`domaincheck.php` è la variante minima: controlla l'host del livello corrente di primo livello rispetto a un dominio codificato e reindirizza a quel dominio mantenendo il percorso della pagina corrente tramite `rel_url()`. Copialo in `template/inc_script/frontend_init/domaincheck.php` e adatta nomi host e ID di livello. Non esegue alcun rilevamento della lingua del browser.

## Blocchi di lingua {/* #language-blocks */}

Scrivi testo per una lingua specifica all'interno di un blocco di lingua:

```
[LANG:de]Deutscher Text[/LANG:de]
[LANG:en]English text[/LANG:en]
```

La sintassi legacy funziona allo stesso modo:

```
[de]Deutscher Text[/de]
[en]English text[/en]
```

Il tag di chiusura ripete il codice della lingua, quindi `[LANG:de]…[/LANG:de]` si chiude con `[/LANG:de]` e `[de]…[/de]` si chiude con `[/de]`. I tag non distinguono maiuscole e minuscole. Il blocco di lingua mantiene il proprio contenuto quando la lingua del blocco corrisponde alla lingua attiva del frontend e lo rimuove altrimenti. Un blocco per `en` resta visibile anche quando la lingua attiva è `en-gb`. I blocchi di lingua funzionano nel contenuto della pagina e nel titolo della pagina, e solo per le lingue nell'elenco delle lingue consentite.

## Token di traduzione {/* #translation-tokens */}

Scrivi `@@custom_text@@` attorno a un testo che vuoi tradurre per lingua del frontend. Quando la traduzione è abilitata, phpwcms sostituisce il token con la traduzione della lingua attiva del frontend. Il testo del token viene ripulito dagli spazi prima di essere usato.

Le traduzioni sono memorizzate per lingua del frontend e modificate in **Design** → **Traduzioni dei template**. Il primo rendering di un nuovo token crea una voce per la lingua attiva con il testo del token come traduzione predefinita. Nell'elenco:

- L'elenco mostra le colonne **Token / Testo predefinito** e **Traduzione**.
- Usa **Filtro** per mostrare i token **Tutti**, **Traduzione mancante** o **Tradotto**.
- Inserisci una traduzione e salvala, oppure fai clic su **Aggiungi token** per creare a mano una voce di token.
- Elimina un token con la sua azione di eliminazione.

I limiti proteggono i file di lingua generati:

- Un token più lungo della lunghezza massima configurata viene renderizzato come testo semplice e non viene scritto nel file di lingua. Il massimo predefinito è di 1024 caratteri.
- Un token che contiene caratteri di controllo viene renderizzato come testo semplice e non viene scritto nel file di lingua.
- Un file di lingua che supera la dimensione massima configurata non riceve più nuove voci. Le traduzioni esistenti continuano a essere renderizzate e i nuovi token vengono renderizzati come il loro testo semplice. Il massimo predefinito è 1 MiB.
- Entrambi i limiti possono essere impostati su illimitato nella configurazione.

:::warning
Un token di traduzione è solo testo semplice. Non inserire codice, HTML o dati binari in un testo di token.
:::

:::note
L'analisi dei blocchi di lingua e dei token di traduzione è abilitata per impostazione predefinita. Un amministratore può disattivarle in **Sistema** → **Configurazione**.
:::

:::note
I tag dei blocchi di lingua e i token di traduzione vengono elaborati in fase avanzata del rendering della pagina, dopo il rendering dei content part.
:::

:::note
Quando è abilitata la gestione della lingua dei contenuti, phpwcms usa la lingua del livello della struttura o dell'articolo per risolvere il contenuto.
:::

## Passi successivi {/* #next-steps */}

- Imposta la lingua di un livello: [Azioni sul livello](../structure/02-level-actions.md).
- Imposta la lingua di un articolo: [Creare un articolo](../articles/01-create-article.md).
- Traduci i metadati dei file: [Caricare file](../files-images/02-upload-files.md).
- Esplora i tipi di content part: [Content part](../content-parts/index.md).
