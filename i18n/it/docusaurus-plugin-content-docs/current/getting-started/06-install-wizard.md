---
title: Procedura guidata di installazione
description: "Segui la procedura guidata di installazione di phpwcms pagina per pagina, dalla licenza e il controllo di sistema alla configurazione completata."
sidebar_position: 2
---

# Procedura guidata di installazione

La procedura guidata di installazione installa phpwcms nel browser. Controlla l'ambiente del server, crea le tabelle del database, configura l'account amministratore e scrive il file di configurazione. Questa pagina illustra tutte e otto le pagine con schermate.

## Cosa farai {/* #what-you-will-do */}
1. Accettare la licenza e rivedere il controllo dell'ambiente.
2. Scegliere l'edizione e inserire la connessione al database.
3. Creare l'account amministratore e configurare URL del sito ed email.
4. Confermare percorsi, impostazioni predefinite dei contenuti e set di template.
5. Concludere con il controllo dei permessi e rimuovere la directory `setup`.

## Prima di iniziare {/* #before-you-start */}
- I file di phpwcms sono caricati e la configurazione del web server è pronta. Vedi [Installare phpwcms](01-install.md).
- Disponi di host database, nome database, utente e password.
- L'utente del database può creare tabelle e la procedura guidata può creare il database stesso quando manca.
- Le pagine sono raggiunte tramite HTTPS. La barra di avanzamento in alto mostra gli otto passaggi ed evidenzia quello corrente.

## 1. Licenza {/* #1-license */}
Apri `https://<your-site>/setup/index.php`. La prima pagina mostra la GNU General Public License. Scorri la casella della licenza fino alla fine; solo allora la casella di controllo diventa attiva.

1. Scorri il testo della licenza fino in fondo.
2. Seleziona **I have read and accept the GNU General Public License**.
3. Fai clic su **I Agree & Continue**.

![Pagina della licenza con la casella GPL accettata e il pulsante continua](/img/manual/install/01-license.webp)

:::note
phpwcms rifiuta di eseguire la procedura guidata mentre `include/config/conf.inc.php` esiste. In quel caso l'installazione è segnalata come bloccata in questa pagina. Rimuovi il file per eseguire di nuovo la configurazione, oppure vai alla pagina di accesso.
:::

## 2. Controllo di sistema {/* #2-system-check */}
La procedura guidata ispeziona il server e mostra badge verdi per ogni requisito trovato. Controlla il web server, la versione di PHP (8.5 o superiore), l'estensione e il driver client MySQLi e la libreria sodium.

![Controlli principali dell'ambiente con badge di stato verdi](/img/manual/install/02-system-check.webp)

Sotto i controlli principali la procedura guidata elenca gli strumenti di elaborazione immagini e i formati supportati. Almeno un motore è necessario per le miniature. Imagick, la riga di comando di ImageMagick, GraphicsMagick, GD e NetPBM vengono rilevati separatamente.

![Strumenti per le immagini rilevati e relativi formati supportati](/img/manual/install/02b-system-check-tools.webp)

Rivedi le raccomandazioni rimanenti: estensioni PHP come curl, mbstring, intl, openssl, zip e fileinfo, oltre a limite di memoria e dimensioni di caricamento. Gli avvisi non bloccano l'installazione. La procedura guidata si ferma solo se `setup/setup.conf.inc.php` non è scrivibile; segui il suggerimento nella pagina per correggere i permessi.

Fai clic su **Continue**.

## 3. Edizione {/* #3-edition */}
Scegli l'edizione:

- **Standard Edition** — l'edizione gratuita GPL. Lascia vuota la chiave di licenza. È la scelta normale.
- **Whitelabel Edition** — inserisci la chiave di licenza whitelabel firmata che hai ricevuto. La procedura guidata convalida la chiave e mostra licenziatario, dominio e scadenza.

Fai clic su **Start Setup**.

![Selezione dell'edizione con Standard Edition e il campo facoltativo per la chiave whitelabel](/img/manual/install/03-edition.webp)

## 4. Database {/* #4-database */}
Inserisci i dettagli della connessione al database. La procedura guidata mantiene la pagina aperta e mostra la sezione successiva dopo ogni **Save & Continue**.

| Campo | Cosa inserire |
| --- | --- |
| **Host & Port** | Host e porta del server database; i server locali di solito usano `localhost` e `3306`. |
| **DB Username** | Utente del database. |
| **DB Password** | Password per quell'utente. |
| **Database Name** | Nome del database. Viene creato automaticamente se non esiste. |
| **Table Prefix** | Prefisso per tutte le tabelle phpwcms; il valore predefinito `phpwcms` va bene. |
| **Persistent Connection** | Lascia disattivato a meno che il tuo host non raccomandi connessioni MySQL persistenti. |

![Modulo di connessione al database compilato](/img/manual/install/04-database.webp)

1. Compila i dettagli della connessione e fai clic su **Save & Continue**. La procedura guidata si connette e mostra la versione di MySQL o MariaDB rilevata.
2. In **Language & Charset Settings**, scegli la lingua predefinita del frontend e seleziona tutte le lingue che il tuo sito supporterà. La collation è impostata su `utf8mb4_unicode_ci`; le nuove installazioni usano sempre UTF-8 con `utf8mb4`. Fai clic su **Save & Continue**.

![Impostazioni di lingua e set di caratteri con l'inglese selezionato come lingua predefinita](/img/manual/install/05-database-language.webp)

3. In **Database Schema Initialization**, lascia selezionato **Create initial phpwcms database tables** e fai clic su **Save & Continue**. La procedura guidata segnala la creazione riuscita delle tabelle.

Ora compare la sezione **Superuser Administrator Settings**. Crea il tuo account amministratore del backend:

| Campo | Cosa inserire |
| --- | --- |
| **Admin Full Name** | Nome visualizzato, per esempio `Webmaster`. |
| **Admin Username** | Nome di accesso. |
| **Password**, **Repeat Password** | Una password robusta; entrambe devono coincidere. |
| **Admin Email** | Indirizzo che riceve la posta di sistema e i link di recupero password. |

![Tabelle create e modulo dell'account amministratore](/img/manual/install/06-admin-account.webp)

4. Compila l'account e fai clic su **Save & Continue**. La procedura guidata conferma l'amministratore salvato e cambia il pulsante in **Continue to Step 3**.
5. Fai clic su **Continue to Step 3**.

:::tip
Annota nome del database e prefisso delle tabelle. Servono entrambi solo quando ripristini un backup o modifichi le tabelle in seguito.
:::

## 5. URL del sito ed email {/* #5-site-url-and-email */}
La procedura guidata rileva l'URL del sito e il fuso orario. Accetta i valori rilevati a meno che il sito non sia dietro un proxy o usi un URL pubblico canonico; in quel caso inserisci l'URL pubblico.

| Campo | Cosa inserire |
| --- | --- |
| **Site Basis URL** | Indirizzo pubblico del sito. Lascia vuoto per usare l'URL rilevato. |
| **PHP Timezone** | Fuso orario del server per date e orari. |
| **From / Reply-To Email** | Indirizzo mittente per la posta di sistema; usa un indirizzo del tuo dominio. |
| **From / Reply-To Name** | Nome del mittente. |
| **Mail Transport** | `PHP mail()`, **SMTP Server** o `UNIX sendmail`. SMTP è la scelta affidabile per la maggior parte degli host. |
| **SMTP Host & Port**, **Encryption**, **SMTP Username / Password** | Mostrati quando si sceglie SMTP. Attiva **Use SMTP Authentication** quando il server richiede un accesso. |

Fai clic su **Save & Continue**.

![Impostazioni di URL del sito, fuso orario e trasporto mail](/img/manual/install/07-site-email.webp)

:::note
La maggior parte dei problemi di posta dipende dal trasporto mail. In caso di dubbio, lascia selezionato `PHP mail()` e passa a SMTP in seguito in **Sistema → Configurazione** sotto **Email**. La pagina di configurazione dispone dell'azione **Invia email di prova**.
:::

## 6. Percorsi interni e archiviazione {/* #6-internal-paths-and-storage */}
I nomi dei percorsi sono precompilati e richiedono modifiche solo per server insoliti o installazioni in una sottodirectory. I valori dei percorsi non devono iniziare o terminare con una barra.

| Campo | Valore predefinito | Scopo |
| --- | --- | --- |
| **Document Root** | Percorso del server rilevato | Percorso del server della document root. |
| **phpwcms Subdirectory** | vuoto | Nome della cartella di installazione quando phpwcms non è nella document root. |
| **File Archive Directory** | `filearchive` | Archiviazione privata dei file. |
| **Template Directory** | `template` | Template del sito. |
| **FTP Upload Directory** | `upload` | Area di caricamento FTP. |
| **Private Storage Directory** | `../phpwcms-storage` | Cartella fuori dalla document root per file temporanei, cache, log, backup e caricamenti di moduli. |
| **CDN Image URL** | vuoto | Dominio CDN opzionale per le immagini visualizzate. |

![Percorsi interni e impostazioni dell'archiviazione privata](/img/manual/install/08-paths.webp)

Fai clic su **Save & Continue**. La procedura guidata crea l'albero di archiviazione privata quando manca e si ferma se la directory non può essere creata o non è scrivibile.

## 7. Impostazioni predefinite di contenuti e media {/* #7-content-and-media-defaults */}
Imposta i limiti di base e scegli i set di template:

| Campo | Significato |
| --- | --- |
| **Max File Upload Size** | Dimensione massima di caricamento in byte. |
| **Content Column Width** | Larghezza di base della colonna dei contenuti in pixel. |
| **Thumbnail Dimensions** | Dimensione delle miniature negli elenchi. |
| **Preview Dimensions** | Dimensione delle immagini di anteprima e popup. |
| **Session Timeout** | Durata della sessione del backend in secondi. |
| **Template Sets & Page Layouts** | Layout di pagina selezionati che vengono installati come layout template; ogni set moderno offre **Full width**, **Left sidebar** e **Right sidebar**. |
| **Install mPDF addon and enable frontend PDF export** | Facoltativo; scarica l'addon mPDF dalla release GitHub corrispondente e abilita l'esportazione PDF. Un download non riuscito non interrompe la configurazione. |
| **Graphics Engine** | Motore per le immagini usato per le miniature. L'elenco segnala i motori installati e consigliati. |
| **CLI Library Path** | Directory dei binari di ImageMagick o GraphicsMagick quando si sceglie un motore da riga di comando. |
| **JPEG Quality**, **WebP Quality** | Qualità di output tra 25 e 100. |
| **Sharpen Level** | Intensità della nitidezza per i motori ImageMagick e GraphicsMagick. |

![Limiti dei contenuti e selezione dei set di template](/img/manual/install/09-media-defaults.webp)

Tutti e tre i layout **Bootstrap 5** sono selezionati per impostazione predefinita. Il primo layout selezionato diventa il template predefinito. Puoi installare in seguito layout di altri set di template selezionando il set nel layout template; la selezione di installazione crea solo i layout template iniziali.

![I rimanenti set di template, l'opzione di esportazione PDF e le impostazioni del motore grafico](/img/manual/install/09b-media-template-sets.webp)

Fai clic su **Save & Continue**.

## 8. Finalizzazione e controllo dei permessi {/* #8-finalization-and-permissions-check */}
L'ultima pagina controlla le directory pubbliche e l'albero di archiviazione privata e mostra un badge verde **Writable (OK)** per ciascuna. Fai clic per proseguire fino alla finalizzazione. La procedura guidata scrive `include/config/conf.inc.php`, crea i file di configurazione dell'installazione dai rispettivi template `dist.*` e installa i layout template selezionati.

![Pagina di finalizzazione con tutte le directory scrivibili e lo stato della configurazione](/img/manual/install/10b-finalize-status.webp)

Lo **Configuration Status** conferma che `conf.inc.php` è stato scritto in `include/config/`. Il banner **ATTENTION** ricorda di eliminare o proteggere la directory `setup`. Usa **Go to Login** per accedere.

## Cosa scrive la procedura guidata {/* #what-the-wizard-writes */}
| Destinazione | Contenuto |
| --- | --- |
| `include/config/conf.inc.php` | La configurazione completa basata sui tuoi input. Viene scritto solo quando non esiste. |
| `include/config/conf.indexpage.inc.php`, `conf.template_default.inc.php`, `feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php` | Copie di installazione create dai rispettivi template `dist.*`. I file esistenti non vengono mai sovrascritti. |
| `.htaccess` | Creato da `_.htaccess` quando la document root non ha un `.htaccess`. |
| `setup/setup.conf.inc.php` | Stato di lavoro della procedura guidata; rimosso dopo la finalizzazione. |
| `include/vendor-mpdf/` | Addon mPDF facoltativo quando selezionato. |
| Database | Le tabelle iniziali, l'account amministratore e i layout template selezionati. |

## Eseguire di nuovo la procedura guidata {/* #re-running-the-wizard */}
- Lo stato della procedura guidata risiede in `setup/setup.conf.inc.php`, quindi puoi uscire e riprendere la procedura.
- Per ricominciare su un server in produzione, elimina `include/config/conf.inc.php`. Le tabelle esistenti del database vengono poi rilevate e riutilizzate; la procedura guidata non le elimina.
- Quando il browser non può scrivere il file di configurazione, la pagina di finalizzazione offre di scaricarlo. Posizionalo tu stesso in `include/config/conf.inc.php`. Il download del file blocca la procedura guidata; rimuovi la riga `$NO_ACCESS = true;` da `setup/setup.conf.inc.php` per riabilitarla.

## Cosa hai imparato {/* #what-you-learned */}
- Cosa controlla e registra ogni pagina della procedura guidata.
- Quali campi della procedura guidata contano per un sito pubblico: URL, fuso orario, trasporto mail, percorso di archiviazione privata e set di template.
- Quali file scrive la procedura guidata e quali lascia invariati.
- Come riavviare in sicurezza la procedura guidata.

## Passi successivi {/* #next-steps */}
- [Configurazione e ambiente](07-configuration.md) — file di configurazione, archiviazione privata e nozioni di base sull'ambiente.
- [Accedere al backend](02-login.md) — accedi con il nuovo account amministratore.
- [Struttura delle directory](08-directory-structure.md) — dove si trova ogni file installato.
