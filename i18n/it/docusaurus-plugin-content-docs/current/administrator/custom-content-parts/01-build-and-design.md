---
title: Creare e progettare content part personalizzati
description: Crea definizioni di content part personalizzati con campi, modalità, preset e template iniziali e progetta il markup di output in template/inc_cntpart/custom/.
sidebar_position: 1
---

# Creare e progettare content part personalizzati

Un content part personalizzato è una struttura dati riutilizzabile che gli editori compilano tramite il content part **Custom CP**. Come amministratore crei la definizione in **Design → Custom Content Parts**: le assegni un nome, scegli se mostra un record o un elenco e definisci i campi. Come integratore progetti l'output in un file template oppure parti dal boilerplate generato.

![L'elenco Custom Content Parts nel menu Design](/img/manual/it/custom-content-parts/01-list.webp)

## Prima di iniziare {/* #before-you-start */}

- Hai effettuato l'accesso con un account che dispone del permesso **Custom Content Parts**. Vedi [Utenti e gruppi di utenti](../users-usergroups/01-users-and-usergroups.md).
- Sai quali dati devono inserire gli editori. Le definizioni sono condivise: modificarne una modifica ogni content part che la usa.

## Aprire il builder {/* #open-the-builder */}

1. Nel backend, apri **Design** → **Custom Content Parts**.
2. L'elenco mostra ogni definizione configurata con le colonne **Stato**, **Titolo**, **Identifier Key**, **Modalità**, **Fields** e **Azioni**.
3. Fai clic su **Nuovo Custom Content Part** per aggiungere una definizione oppure sul pulsante matita di una riga per modificarne una.

L'elenco mostra anche definizioni che provengono da altrove e non possono essere modificate nel backend:

| Etichetta | Significato |
| --- | --- |
| **Preimpostato** | Un preset di file JSON fornito o inserito nella cartella dei preset; elencato per l'uso, in sola lettura |
| **Legacy** | Una definizione registrata tramite un array di configurazione legacy; elencata per l'uso, in sola lettura |

Le voci in sola lettura mostrano **Sola lettura (File)** invece dei pulsanti di azione.

## Impostazioni della definizione {/* #definition-settings */}

![Modifica della definizione Team Members con tabella dei campi e interruttore del template iniziale](/img/manual/it/custom-content-parts/02-edit.webp)

| Campo | Scopo |
| --- | --- |
| Title / Display Name | Nome mostrato agli editori nell'elenco dei tipi di contenuto come `Custom CP: <title>`. Supporta i token di lingua `@@…@@` |
| Identifier Key / Alias | Chiave minuscola per URL, template e JSON. Caratteri consentiti: `a-z`, `0-9`, `-` e `_`. Deve essere univoca |
| Mode | **Ripetitore (Elenco)** mostra uno o più record ordinabili (predefinito); **Elemento singolo** mostra esattamente un record |
| Description | Breve riga di istruzioni mostrata sotto il titolo nell'elenco di amministrazione **Custom Content Parts** |
| Icon | Classe FontAwesome mostrata accanto al titolo nell'elenco di amministrazione, ad esempio `fa-cube` o `fa-star` |
| Active | Le definizioni inattive restano nell'elenco ma non vengono offerte agli editori |

:::note
Al salvataggio la chiave viene convertita in minuscolo e privata degli altri caratteri. Quando almeno un content part usa la chiave, il campo è bloccato e mostra un'etichetta di blocco con il conteggio degli usi. Crea una nuova definizione invece di rinominare una chiave già usata dai contenuti.
:::

:::note
Un titolo senza chiave fa derivare la chiave dal titolo. Due definizioni non possono condividere una chiave.
:::

## Definizioni dei campi {/* #field-definitions */}

La scheda **Definizioni campi** contiene la tabella dei campi. Fai clic su **Aggiungi campo** per aggiungere una riga, trascina la maniglia di spostamento per riordinare le righe e fai clic sul pulsante cestino per rimuoverne una. L'ordine delle righe è l'ordine che vedono gli editori.

| Colonna | Scopo |
| --- | --- |
| Key (Tag) | Chiave del campo in minuscolo. La tabella visualizza in anteprima il tag del template come `{FIELD_KEY}` |
| Label / Title | Etichetta del campo nel modulo dell'editor. La seconda riga contiene il testo segnaposto facoltativo |
| Type | Tipo di campo, vedi la tabella sotto |
| Divider | Visualizza un separatore `<hr>` prima di questo campo nel modulo dell'editor |
| Options / Config | Valori per **Dropdown** e **Radio** e valore predefinito facoltativo per ogni tipo |
| Action | Elimina la riga dopo una conferma |

### Tipi di campo {/* #field-types */}

| Tipo | Valore del tag del template |
| --- | --- |
| Text (Single line) | Testo semplice |
| Textarea | Testo su più righe, facoltativamente renderizzato come HTML o Markdown |
| WYSIWYG Editor | HTML con testo formattato dall'editor configurato |
| Dropdown (Select) | Chiave dell'opzione memorizzata; condizionali per opzione, vedi sotto |
| Radio (Option) | Chiave dell'opzione memorizzata; condizionali per opzione, vedi sotto |
| Checkbox / Toggle | Uno spazio quando attivo, vuoto quando disattivato; usa il condizionale `[FIELD]` per il testo fisso |
| Integer Number | Numero intero |
| Decimal / Float | Numero con decimali |
| Color Picker | Valore di colore |
| Date | Valore di data |
| File Download | URL del file risolto dalla selezione del file center |
| Image Picker | URL dell'immagine risolto dalla selezione del file center |
| URL / Link | Indirizzo web o link |

Il modulo espone solo i valori delle opzioni e il valore predefinito. Le definizioni JSON importate possono anche contenere `class`, `attributes`, `wrapper_class` e `label_class` per un campo; `attributes` vengono inseriti alla lettera e devono provenire solo da configurazione affidabile.

Per **Dropdown** e **Radio**, compila **Opzioni / Configurazione** con un'opzione per riga nella forma `key:Label`. È accettato anche il separatore `=`, e una riga senza separatore usa lo stesso testo come chiave e come etichetta. Un valore di testo con due punti viene diviso solo in corrispondenza del primo due punti.

`{FIELD_KEY}` renderizza la **chiave** dell'opzione memorizzata, non la sua etichetta. Per ogni opzione il renderer compila anche un tag condizionale chiamato `[FIELD_KEY_OPTKEY]…[/FIELD_KEY_OPTKEY]`, dove `OPTKEY` è la chiave dell'opzione in maiuscolo. Usa questi blocchi per stampare etichette o markup per ogni scelta:

```
[STYLE_STYLE1]<strong>Style 1</strong>[/STYLE_STYLE1]
[STYLE_STYLE2]<em>Style 2</em>[/STYLE_STYLE2]
```

Il testo interno del blocco viene inserito solo per l'opzione corrispondente. `{STYLE_STYLE1}` funziona anche come segnaposto semplice: renderizza la chiave dell'opzione quando corrisponde ed è vuoto altrimenti.

### Chiavi riservate {/* #reserved-keys */}

Le chiavi dei campi non devono essere nomi standard dei tag dei content part di phpwcms. Queste chiavi vengono rifiutate:

`title`, `subtitle`, `attr_class`, `attr_id`, `anchor`, `id`, `before`, `after`, `html`, `text`, `cpt_key`, `module`, `cpt_title`, `cpt_desc`, `item_index`, `item_num`, `item_total`

Scegli invece una chiave specifica del dominio come `headline`, `subline` o `cta_label`. Il salvataggio viene rifiutato con un messaggio che nomina la chiave non valida.

:::warning
Modificare la chiave di un campo interrompe i dati esistenti: i record memorizzati mantengono la vecchia chiave e la nuova chiave resta vuota. Preferisci aggiungere un nuovo campo anziché rinominare un campo già compilato dagli editori.
:::

## Template iniziale e file template {/* #starter-template-and-template-files */}

phpwcms renderizza un content part personalizzato tramite un file template. Un file template è obbligatorio: senza di esso il content part non produce alcun output. phpwcms cerca i file seguenti in ordine e usa la prima corrispondenza:

1. `template/inc_cntpart/custom/<key>/default.tmpl`
2. `template/inc_cntpart/custom/<key>/default.html`
3. `template/inc_cntpart/custom/<key>.tmpl`
4. `template/inc_cntpart/custom/<key>.html`
5. `default.tmpl` / `default.html` del set di template attivo come ultimo ripiego

La forma con cartella prevale quando esistono sia `default.tmpl` sia un file piatto. L'interruttore del template iniziale scrive sempre la forma con cartella.

### Creare un template iniziale {/* #create-a-starter-template */}

1. Salva la definizione in modo che la chiave esista.
2. Nel modulo di modifica, mantieni attivo l'interruttore **Crea automaticamente il file template:** per scrivere il boilerplate al salvataggio. Quando il file esiste già, l'interruttore è etichettato **Sovrascrivi file template:** ed è disattivato per impostazione predefinita.
3. In alternativa copia l'area di testo **Template di base** con **Copia negli appunti** e salvala manualmente nel percorso mostrato sopra.

Il modulo mostra un'etichetta verde con il percorso quando il file template esiste.

### Sintassi del template {/* #template-syntax */}

Il boilerplate generato mostra i tag supportati dal renderer. Ogni tag di sezione ha una controparte `_ELSE` (`[FIELD_KEY_ELSE]…[/FIELD_KEY_ELSE]`, `[TITLE_ELSE]…[/TITLE_ELSE]`, `[ATTR_CLASS_ELSE]…[/ATTR_CLASS_ELSE]`) che viene renderizzata quando il tag è vuoto:

| Tag | Valore |
| --- | --- |
| `{FIELD_KEY}` | Valore del campo `field_key`, con la chiave in maiuscolo |
| `[FIELD_KEY]…[/FIELD_KEY]` | Sezione renderizzata solo quando il campo ha un valore |
| `{CUSTCTP_FIELD_KEY}`, `[CUSTCTP_FIELD_KEY]…[/CUSTCTP_FIELD_KEY]` | Forme con prefisso degli stessi tag; usale quando una chiave di campo entrerebbe in conflitto con un tag standard di un content part |
| `[TITLE]…[/TITLE]` | Sezione intorno al titolo del content part |
| `{TITLE}`, `{SUBTITLE}` | Titolo e sottotitolo del content part |
| `[ATTR_CLASS]…[/ATTR_CLASS]` | Sezione intorno al valore dell'attributo `class`, in modo che un attributo class vuoto non lasci markup estraneo |
| `{ATTR_CLASS}`, `{ATTR_ID}` | Attributo class e ID dalle impostazioni del content part |
| `{TEXT}`, `{HTML}` | Contenuto dai campi testo semplice e HTML del modulo del content part |
| `{BEFORE}`, `{AFTER}` | Valori di spaziatura del content part |
| `{ANCHOR}`, `{ID}` | Interruttore anchor e ID del content part |
| `{CPT_KEY}`, `{CPT_TITLE}`, `{CPT_DESC}` | Chiave, titolo e descrizione della definizione del content part |

In modalità **Ripetitore (Elenco)** il template usa anche sezioni dei record:

| Sezione | Racchiude |
| --- | --- |
| `<!--CUSTOM_HEADER_START//-->…<!--CUSTOM_HEADER_END//-->` | Markup prima del primo record |
| `<!--CUSTOM_ENTRY_START//-->…<!--CUSTOM_ENTRY_END//-->` | Un record; ripetuto per ogni voce |
| `<!--CUSTOM_FOOTER_START//-->…<!--CUSTOM_FOOTER_END//-->` | Markup dopo l'ultimo record |
| `<!--CUSTOM_ENTRY_SPACER_START//-->…<!--CUSTOM_ENTRY_SPACER_END//-->` | Markup facoltativo inserito tra due record; un'interruzione di riga se assente |

Nel template della voce sono disponibili questi tag di ciclo:

| Tag | Valore |
| --- | --- |
| `{ITEM_INDEX}` | Indice del record corrente con base zero |
| `{ITEM_NUM}` | Numero del record corrente con base uno |
| `{ITEM_TOTAL}` | Numero totale di record |
| `[ITEM_FIRST]…[/ITEM_FIRST]`, `[ITEM_FIRST_ELSE]…[/ITEM_FIRST_ELSE]` | Renderizzata solo per il primo record, o per tutti gli altri |
| `[ITEM_LAST]…[/ITEM_LAST]`, `[ITEM_LAST_ELSE]…[/ITEM_LAST_ELSE]` | Renderizzata solo per l'ultimo record, o per tutti gli altri |
| `[ENTRY_DATA]…[/ENTRY_DATA]` | Mantenuto per record e raccolto; `[DATA]…[/DATA]` nell'intestazione o nel piè di pagina riceve tutti i dati delle voci raccolti |

La modalità Single Item renderizza il template una volta senza le tre sezioni dei record.

:::tip
Il boilerplate sceglie il markup per tipo di campo: le caselle di controllo renderizzano un'etichetta, le immagini un tag `<img>` e gli URL un link. Sostituisci markup ed classi di esempio con il markup che serve al tuo sito e mantieni intorno ad essi i tag di sezione.
:::

:::note
I template personalizzati in `template/inc_cntpart/custom/` sono file dell'installazione. Restano al loro posto attraverso gli aggiornamenti. Conservane una copia con i backup dei template.
:::

## Importazione ed esportazione {/* #import-and-export */}

- **Esporta JSON** in una riga dell'elenco scarica la definizione come `custom_cpt_<key>.json`.
- **Importa JSON** nella pagina dell'elenco accetta un file caricato o JSON incollato. L'importazione crea una nuova definizione e ignora l'ID memorizzato; una definizione con la stessa chiave non viene sovrascritta.
- Un JSON non valido viene rifiutato con un messaggio e nulla viene salvato.

Usa esportazione e importazione per spostare una definizione tra installazioni. Invia con essa il file template e controlla chiavi dei campi e opzioni nella copia importata.

## Eliminare una definizione {/* #delete-a-definition */}

Usa il pulsante cestino nella riga dell'elenco e conferma. L'eliminazione rimuove la riga della definizione da **Custom Content Parts** e dall'elenco dei tipi di contenuto. I content part che usano già la chiave mantengono i record memorizzati e le pagine esistenti continuano a essere renderizzate tramite il file template in `template/inc_cntpart/custom/<key>/`. Gli editori non possono più aggiungere nuovi content part di quel tipo. Crea di nuovo una definizione con la stessa chiave per modificare i valori memorizzati nel modulo.

:::warning
L'eliminazione di una definizione non è reversibile nel backend. Esportala prima quando dei content part la usano.
:::

## Vista dell'editore {/* #editor-view */}

Gli editori aggiungono il content part Custom CP e scelgono la definizione in base al titolo e all'icona. Il modulo e la gestione dei record sono descritti in [CP personalizzato](../../editor/content-parts/36-custom-cp.md).

## Vedi anche {/* #see-also */}

- [Content part Custom CP](../../editor/content-parts/36-custom-cp.md)
- [Sistema di template](../../integrator/templates/01-template-system.md)
- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
