---
title: Script frontend
description: Esegui PHP personalizzato in ogni rendering della pagina con script init, script render e trigger dei content part.
sidebar_position: 1
---

# Script frontend

Gli script frontend ti permettono di eseguire il tuo PHP all'interno di ogni rendering di pagina del frontend senza modificare i file core. Due directory di hook coprono il ciclo di vita della pagina: gli script init vengono eseguiti presto e gli script render vicino alla fine.

## Directory degli script {/* #script-directories */}

| Directory | Esecuzione | Interruttore di configurazione |
| --- | --- | --- |
| `template/inc_script/frontend_init/` | Dopo il caricamento di template e page layout, prima del rendering dell'articolo | `allow_ext_init`, abilitato per impostazione predefinita |
| `template/inc_script/frontend_render/` | Dopo la cascata dei tag di sostituzione, prima del passaggio finale di rendering del dispositivo | `allow_ext_render`, abilitato per impostazione predefinita |

Colloca i tuoi file di script direttamente in una delle due directory. Entrambe le directory contengono un file `.htaccess` che blocca l'accesso HTTP diretto.

Gli esempi forniti si trovano nella sottodirectory `disabled/`. Sposta un file di esempio di un livello più in alto per attivarlo.

## Ordine di esecuzione {/* #execution-order */}

1. phpwcms carica configurazione, template e page layout.
2. Vengono caricati gli script in `template/inc_script/frontend_init/`.
3. I moduli attivi aggiungono i propri script init di modulo.
4. L'articolo e i suoi content part vengono renderizzati.
5. La cascata dei tag di sostituzione elabora la pagina.
6. Vengono caricati gli script in `template/inc_script/frontend_render/`.
7. I moduli attivi aggiungono i propri script render di modulo.
8. Viene eseguito il passaggio finale di rendering del dispositivo.

I file vengono caricati una volta per richiesta in ordine alfabetico per nome file. Le sottodirectory vengono ignorate. Vengono caricati solo file con estensione `.php`. Gli altri file nella directory restano disponibili come dati.

## Script init {/* #init-scripts */}

Gli script init vengono eseguiti prima che esista qualsiasi markup della pagina. Il contesto della pagina è pronto: configurazione, dati della struttura, livelli del breadcrumb, impostazioni del template, page layout e valori predefiniti dei template.

Usi tipici:

- Reindirizzare un visitatore in base al livello della struttura o al dominio.
- Gestire la selezione della lingua del frontend e i reindirizzamenti.
- Impostare l'ID body dal primo livello della struttura.
- Preparare il contesto dell'utente del frontend per il content part di login.
- Registrare callback di trigger dei content part.

Tra gli esempi forniti ci sono uno script di reindirizzamento della lingua, uno script di controllo del dominio, uno script di iniezione dell'ID body e lo script init del login del frontend.

## Script render {/* #render-scripts */}

Gli script render ricevono il markup quasi completo della pagina nella voce di contenuto `all` e lo modificano sul posto. Ricevono anche il contenuto renderizzato, la configurazione, le impostazioni del template, il page layout e i valori predefiniti dei template.

Usi tipici:

- Sostituire segnaposto personalizzati `{MYTAG}` nel markup della pagina.
- Riscrivere link o shortcode dopo il rendering di tutti i content part.
- Aggiungere markup generato alla pagina.
- Registrare tag di sostituzione personalizzati per un passaggio di analisi successivo (richiede `parse_html_mode` impostato su `after` o `before+after`).
- Aggiungere script o stili all'head della pagina.

Gli script render vengono eseguiti prima del passaggio finale del dispositivo e prima dell'inserimento di meta e OpenGraph. Il markup che scrivono passa comunque i passaggi di analisi successivi.

## Tag di sostituzione personalizzati negli script render {/* #custom-replacement-tags-in-render-scripts */}

Uno script render può registrare tag di sostituzione globali personalizzati nella voce di contenuto `globalRT`. phpwcms sostituisce questi tag nel passaggio `html_parser()` che elabora anche `globalRT`. Con il valore predefinito `parse_html_mode` `before`, quel passaggio viene eseguito prima degli script render, quindi i tag registrati da uno script render non vengono sostituiti. Imposta `parse_html_mode` su `after` o `before+after` per eseguire il passaggio dopo gli script render oppure sostituisci i segnaposto direttamente in `$content['all']`.

## Trigger dei content part {/* #content-part-triggers */}

Gli script init e render possono registrare un callback di trigger dei content part con la funzione di registrazione del trigger. phpwcms chiama ogni callback registrato per ciascun content part renderizzato e passa il markup del content part e il suo record del database.

Usa un trigger di content part quando un segnaposto necessita di valori dal record del content part, come una data di creazione o un valore di campo personalizzato. Il modulo glossary usa uno script render per sostituire gli shortcode del glossario con markup di abbreviazione.

## Script dei moduli {/* #module-scripts */}

I moduli registrano script di hook nel proprio file di default del modulo. phpwcms raccoglie gli script di tutti i moduli attivi e li include subito dopo gli script della directory dei template.

| Flag | Script del modulo |
| --- | --- |
| `$_module_fe_init` | `include/inc_module/<module>/frontend.init.php` |
| `$_module_fe_render` | `include/inc_module/<module>/frontend.render.php` |

Gli script render dei moduli seguono le stesse regole e usano le stesse variabili globali degli script in `template/inc_script/frontend_render/`.

## Dati disponibili {/* #available-data */}

| Variabile | Disponibile in | Uso tipico |
| --- | --- | --- |
| `$phpwcms` | Entrambi | Valori di configurazione e dati dello user agent |
| `$content` | Entrambi | Dati della struttura, contenuto principale, articoli, blocchi di contenuto |
| `$content['all']` | Solo render | Markup completo della pagina |
| `$content['globalRT']` | Solo render | Tag di sostituzione personalizzati, sostituiti solo quando `parse_html_mode` include `after` |
| `$template_default` | Entrambi | Array di classi, attributi e impostazioni |
| `$block` | Entrambi | Impostazioni del template di layout e voci personalizzate dell'head |
| `$pagelayout` | Entrambi | Valori del page layout |

Gli helper per costruire l'head funzionano in entrambi i livelli: meta tag, JavaScript inline, script DOM-ready, inizializzazione delle librerie e voci dirette nell'array personalizzato dell'head. Le voci personalizzate dell'head con chiavi con prefisso `head_` restano nell'head della pagina anche quando gli script passano al body.

## Sicurezza {/* #security */}

1. Ogni script deve controllare che `PHPWCMS_ROOT` sia definita all'inizio e fermarsi altrimenti.
2. Considera entrambe le directory come codice distribuito, non come archiviazione di media. Gli script vengono eseguiti con pieni diritti di richiesta e possono leggere sessioni o reindirizzare risposte.
3. Disabilita un livello impostando il suo interruttore di configurazione a `0`.

Entrambi i livelli sono disattivati quando il loro interruttore è disabilitato. Un'installazione pubblica rafforzata può funzionare senza di essi.

## Quando usare gli script frontend {/* #when-to-use-frontend-scripts */}

| Esigenza | Usa |
| --- | --- |
| Reindirizzare o impostare il contesto prima del rendering | `frontend_init` |
| Modificare il markup finale della pagina | `frontend_render` |
| Aggiungere un tag di sostituzione globale | `frontend_render` con `globalRT` (richiede `parse_html_mode` `after` o `before+after`) |
| Aggiungere valori di content part dal record del database | Trigger dei content part |
| Estendere il comportamento per un modulo | Script init o render del modulo |

Usa prima un template di content part o un tag di layout. Aggiungi uno script frontend solo quando il sistema di template non riesce a esprimere la modifica.

## Pagine correlate {/* #related-pages */}

- [Tag di layout](../layout-tags/01-layout-tags.md)
- [Sistema di template](../templates/01-template-system.md)
