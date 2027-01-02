---
title: Impostazioni SEO
description: Configura riscrittura URL, alias, link canonici, condivisione social e impostazioni della sitemap in phpwcms.
sidebar_position: 1
---

# Impostazioni SEO

Le impostazioni per i motori di ricerca combinano valori di configurazione a livello di sito con campi per pagina su livelli della struttura e articoli. Modifica i valori a livello di sito in **Sistema → Configurazione** nel gruppo **URL e alias**. Modifica i valori per pagina nel modulo del livello della struttura e nel modulo dell'articolo.

![Il gruppo di impostazioni URLs & aliases nella pagina Configuration](/img/manual/it/seo-settings/01-urls-aliases.webp)

## URL e alias {/* #urls-and-aliases */}

Apri **Sistema → Configurazione** ed espandi **URL e alias**:

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `rewrite_url` | `1` | Abilita gli URL riscritti. Richiede regole di riscrittura corrispondenti nel web server. |
| `rewrite_ext` | `.html` | Suffisso dell'URL. Il valore `/` produce URL che terminano con una barra. Usato solo quando `rewrite_url` è attivo. |
| `alias_allow_slash` | `1` | Consente `/` all'interno di alias di struttura e articolo. |
| `alias_allow_utf8` | `1` | Mantiene i caratteri speciali UTF-8 negli alias. Il set di caratteri deve essere UTF-8. |
| `alias_auto_path` | `0` | Costruisce gli alias dal percorso della struttura, ad esempio `folder/folder/article`. Richiede `alias_allow_slash`. |
| `allow_empty_alias` | `false` | Se `true`, lascia l'alias vuoto quando il campo viene lasciato vuoto. |
| `force301_id2alias` | `false` | Reindirizza all'alias le richieste effettuate tramite ID di articolo o di struttura. |
| `force301_2struct` | `false` | Reindirizza al livello della struttura quando il livello contiene esattamente un articolo. |
| `remove_empty_get_vars` | `true` | Rimuove dagli URL i parametri GET vuoti. |
| `disable_next_prev` | `false` | Elimina i tag link precedente e successivo dalla paginazione dei content part. |

Modifica i valori e fai clic su **Salva valori**. La riscrittura degli URL richiede regole di riscrittura sul web server. Rivolgiti al tuo provider di hosting quando gli URL riscritti non vengono risolti.

`log_404error` (predefinito `false`) registra gli accessi 404 nel log in modo da poter creare reindirizzamenti da essi. Si trova nel gruppo **Valori predefiniti contenuto**, non in **URL e alias**. `reserved_alias` (predefinito vuoto) elenca i nomi di alias che non possono mai essere usati e appartiene al gruppo **Altre impostazioni**.

## Come funziona la riscrittura degli URL {/* #how-url-rewriting-works */}

Con `rewrite_url = 1` phpwcms costruisce i link del frontend dall'alias del livello della struttura o dell'articolo invece che da `index.php?alias`:

| `rewrite_ext` | URL generato per l'alias `my/structure/article` |
| --- | --- |
| `.html` (predefinito) | `/my/structure/article.html` |
| `/` | `/my/structure/article/` |
| un altro suffisso come `.htm` | `/my/structure/article.htm`; le regole server fornite riscrivono solo `.html`/`.phtml`, quindi aggiungi una regola di riscrittura corrispondente per il suffisso |
| vuoto | semplice percorso `my/structure/article` senza suffisso; evita questo valore e imposta `rewrite_url = 0` per disattivare la riscrittura |

Con `rewrite_url = 0` phpwcms genera semplici link `index.php?my/structure/article` e `rewrite_ext` non ha alcun effetto. Quando la chiave `rewrite_ext` manca in `conf.inc.php`, phpwcms ripiega su `.html` (`default.inc.php:214`).

Solo l'identità della pagina (l'alias) diventa il percorso. Parametri aggiuntivi come paginazione o valori di filtro restano una normale stringa di query dopo di esso, ad esempio `/my/structure/article/?page=2` o `/my/structure/article.html?page=2`.

Il web server passa il percorso indietro a phpwcms: la regola catch-all `RewriteRule ^(.+)/?$ ./index.php?$1` (Apache), la corrispondente `rewrite ^/(.+)/?$ /index.php?$1` (Nginx) e il catch-all `<rule>` in `web.config` (IIS) trasformano `/my/structure/article/` in `index.php?my/structure/article`. phpwcms rimuove le barre iniziali e finali e cerca l'alias nelle tabelle della struttura e degli articoli. Le configurazioni server fornite contengono già la regola, quindi un alias corretto viene risolto senza ulteriori modifiche al server.

Il percorso nell'URL è l'alias. Un singolo alias `article` produce `/article/`; un URL a più segmenti come `/my/structure/article/` richiede un alias che contenga barre.

## URL in stile directory senza .html {/* #directory-style-urls-without-html */}

Per trasformare `/my/structure/article.html` in `/my/structure/article/`:

1. Apri **Sistema → Configurazione**, espandi **URL e alias**.
2. Imposta `rewrite_ext` su `/`.
3. Mantieni attivo `alias_allow_slash`. Il valore predefinito è `1`.
4. Rendi gli alias simili a percorsi, con una delle due opzioni:
   - Attiva `alias_auto_path`. phpwcms antepone a ogni alias il percorso della sua struttura, così il livello `my`, il livello figlio `structure` e l'articolo `article` ricevono l'alias `my/structure/article`. Esegui **Amministrazione → Alias** successivamente per ricostruire gli alias esistenti; mantieni attivo **Salva reindirizzamenti 301 dai vecchi alias**.
   - Oppure inserisci manualmente il percorso completo nei campi **Dai un alias a questa categoria** e **Alias** dell'articolo, ad esempio `my/structure/article`.
5. Salva la configurazione e ricarica una pagina nel frontend.

Il frontend collega quindi `/my/structure/article/`. Le regole fornite per Apache, Nginx e IIS risolvono sia la forma `.html` sia quella con barra senza modifiche. Non è necessaria alcuna regola server aggiuntiva per la barra finale.

### Cosa cambia dopo il passaggio {/* #what-changes-after-switching */}

- **Vecchi link `.html`:** la regola di riscrittura generica per `.html` rimuove il suffisso e trova comunque l'alias, quindi i vecchi link continuano a funzionare ma mostrano un secondo URL per la stessa pagina. Per reindirizzarli con 301, aggiungi una regola server prima della regola generica per `.html`. Esempio Apache:

  ```apache
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^(.+)\.html$ /$1/ [R=301,L,QSA]
  ```

  Nginx e IIS richiedono il reindirizzamento corrispondente prima della loro riscrittura generica per `.html`. **Amministrazione → Collegamento & Reindirizzamento** gestisce solo richieste che non vengono risolte in una pagina, quindi non può reindirizzare un URL `.html` che viene ancora risolto. Il link canonico nell'intestazione della pagina punta già all'URL con barra.
- **Link misti:** le pagine il cui alias non è stato ricostruito mantengono il loro alias a un singolo segmento, quindi i loro link generano `/old-alias/` invece di `/my/structure/article/`. Ricostruisci gli alias in **Amministrazione → Alias** e controlla l'anteprima prima di confermare.
- **Alias con punti:** mantieni distinti estensione e alias. Con `rewrite_ext = '/'` un punto finale in un alias fa parte dell'alias, non è un'estensione di file.
- **URL forzati:** `force301_id2alias` e `force301_2struct` reindirizzano all'URL dell'alias nella forma impostata da `rewrite_ext`, quindi seguono il passaggio.

:::tip
Prova prima una pagina con la nuova impostazione, poi esegui **Amministrazione → Alias** e aggiungi i reindirizzamenti 301 per i vecchi URL `.html`.
:::

## Ricostruire gli alias {/* #rebuild-aliases */}

1. Apri **Amministrazione → Alias**.
2. Scegli se mantenere il segmento di alias attuale o rigenerarlo dal nome della categoria o dal titolo dell'articolo.
3. Mantieni abilitato **Salva reindirizzamenti 301 dai vecchi alias** per far continuare a funzionare i vecchi URL.
4. Invia il modulo.
5. Controlla la finestra di anteprima.
6. Conferma l'anteprima entro 15 minuti.

L'anteprima viene rinnovata se nel frattempo gli alias sono cambiati. Le vecchie voci di reindirizzamento non vengono mai sovrascritte. Le voci nel cestino e la pagina iniziale vengono saltate.

## Campi SEO per pagina {/* #per-page-seo-fields */}

I livelli della struttura e gli articoli hanno propri campi SEO. Apri il modulo del livello o il modulo dell'articolo nel backend per modificarli.

| Pagina | Campi | Risultato |
| --- | --- | --- |
| Livello della struttura | Category title, alternative title, info text, keywords, page title, alias, canonical URL | Meta description, keywords, titolo della pagina, link canonico e URL per il livello. |
| Articolo | Titolo dell'articolo, descrizione, keywords, alias, URL canonico, interruttore OpenGraph | Meta description, keywords, link canonico, dati social e URL per l'articolo. |

Imposta un URL canonico esplicito sul livello o sull'articolo per sovrascrivere il link canonico generato. Un valore sull'articolo sovrascrive il valore del livello. Abilita l'interruttore canonico a livello di sito nel gruppo **URL e alias** per disattivare i tag canonici.

## Condivisione social {/* #social-sharing */}

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `set_sociallink` | per tipo | Imposta lo stato predefinito di condivisione social per articoli, livelli della struttura, news e voci dello shop. L'interruttore di rendering attiva o disattiva l'output OpenGraph. |
| `opengraph_imagesize` | `1200x630x0` | Dimensione dell'immagine di condivisione generata. |
| `twitter_site` | vuoto | Handle dell'account del sito web per il tag site di Twitter. |

L'interruttore OpenGraph per singolo articolo e per livello sovrascrive i valori predefiniti. L'immagine di condivisione usa la prima immagine social dell'articolo o del livello.

## Sitemap e file per i crawler {/* #sitemap-and-crawler-files */}

- La sitemap viene generata in `sitemap.php` nel document root. Aggiungi il suo URL al tuo robots.txt o alla tua console per i motori di ricerca.
- Un livello o un articolo è elencato nella sitemap solo quando la sua casella di controllo **Mappa del sito** è selezionata.
- L'output della sitemap viene memorizzato nella cache per 12 ore nella cartella cache di archiviazione privata. Elimina quel file per rigenerarla immediatamente.
- Le voci personalizzate della sitemap usano i template di sitemap forniti nella directory di configurazione.
- I file per i crawler forniti nel document root sono file semplici. `example.robots.txt` è un esempio da copiare come `robots.txt`, mentre `ai.txt` e `llms.txt` sono file attivi. Adattali al tuo dominio.

:::warning
`alias_auto_path` ricostruisce gli alias del sottoalbero quando rinomini o sposti un livello.
:::

:::note
- Usa **Amministrazione → Collegamento & Reindirizzamento** per gestire le voci di reindirizzamento e i reindirizzamenti 404.
- La registrazione dei referrer dei motori di ricerca è un interruttore di configurazione separato. Gli user agent dei bot non avviano sessioni.
:::

:::tip
Prova una modifica della riscrittura su un URL prima di ricostruire tutti gli alias.
:::

## Vedi anche {/* #see-also */}

- [Log SEO](../modules/02-seolog.md)
- [Creare un articolo](../../editor/articles/01-create-article.md)
- [Albero della struttura](../../editor/structure/01-structure-tree.md)
- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
