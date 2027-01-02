---
title: Whitelabel
description: Attiva una licenza whitelabel firmata e personalizza il backend di phpwcms con il tuo marchio.
sidebar_position: 1
---

# Whitelabel

La modalità whitelabel sostituisce il nome e l'identità di phpwcms nel backend con il tuo marchio. Richiede una chiave di licenza valida e firmata. Senza una chiave valida, l'installazione mantiene il branding standard di phpwcms.

![Il gruppo di impostazioni White Label Branding nella pagina Configuration](/img/manual/it/whitelabel/01-whitelabel.webp)

## Requisiti {/* #requirements */}

- Una chiave di licenza whitelabel emessa per la tua installazione.
- Una firma valida sulla chiave. phpwcms verifica la firma prima di attivare la modalità whitelabel.
- L'estensione PHP `sodium`. È facoltativa per phpwcms stesso, ma la modalità whitelabel non si attiva mai senza di essa.
- Un nome host che corrisponda al modello di dominio nella chiave di licenza.

La chiave di licenza contiene il nome del licenziatario, il modello di dominio, il nome del marchio e una data di scadenza facoltativa. Una chiave scaduta disattiva la modalità whitelabel. Il modello di dominio accetta qualsiasi host, un dominio esatto o un dominio con wildcard.

## Attivare una licenza {/* #activate-a-license */}

1. Apri **Sistema → Configurazione**.
2. Espandi **Branding white label**.
3. Inserisci la chiave di licenza in `whitelabel_key`.
4. Fai clic su **Salva valori**.

La pagina salva la chiave, la controllo e mostra un avviso quando la chiave non è valida per questa installazione. La chiave è memorizzata come segreto. Lascia vuoto il campo per mantenere la chiave attuale.

Per rimuovere una chiave memorizzata, seleziona **Rimuovi licenza**, conferma la finestra di dialogo e fai clic su **Salva valori**.

La procedura guidata di installazione convalida una chiave incollata prima dell'installazione e mostra licenziatario, dominio e data di scadenza.

## Impostazioni del marchio {/* #brand-settings */}

I campi del marchio compaiono nel gruppo **Branding white label** quando è attiva una licenza valida. I valori di configurazione prevalgono sui valori del contenuto della licenza quando entrambi sono impostati.

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `whitelabel_key` | vuoto | Chiave di licenza firmata. Vuota o non valida significa branding standard di phpwcms. |
| `brand_name` | vuoto | Nome del prodotto che sostituisce phpwcms nell'interfaccia del backend, nei titoli delle pagine, nelle etichette e nei messaggi. |
| `brand_logo_light` | vuoto | URL o percorso del logo per il tema chiaro nell'intestazione del backend e nella pagina di accesso. |
| `brand_logo_dark` | vuoto | Logo per il tema scuro. Ripiega su `brand_logo_light`. |
| `brand_logo_email` | vuoto | Logo email come URL o immagine raster incorporata. Sono accettati PNG, JPG, WebP e GIF. |
| `brand_custom_css` | vuoto | URL o percorso del foglio di stile applicato come link nel backend. |
| `brand_support_url` | vuoto | URL di supporto o documentazione. |
| `brand_url` | vuoto | URL del sito web del prodotto usato nel piè di pagina. |
| `brand_copyright` | vuoto | Testo di copyright del piè di pagina. |

## Cosa cambia la modalità whitelabel {/* #what-whitelabel-mode-changes */}

- Le stringhe di lingua del backend e i testi dell'interfaccia che contengono il nome phpwcms usano il nome del tuo marchio.
- Il piè di pagina del backend, il piè di pagina della pagina di accesso e la finestra About mostrano nome del marchio, logo, URL e copyright.
- Le note di rilascio nel pannello System Update usano il nome del marchio.
- Il meta tag generator e le intestazioni di risposta di phpwcms vengono rimossi.

:::note
- Il prefisso delle tabelle del database è indipendente dalla licenza whitelabel. Una chiave di licenza non modifica mai il prefisso delle tabelle.
- Un'impostazione legacy del prefisso delle tabelle del marchio all'interno di una vecchia chiave di licenza viene ignorata. Il prefisso delle tabelle proviene solo dalla configurazione.
:::

:::warning
Conserva la chiave di licenza in un luogo sicuro. Dopo il salvataggio la pagina mostra la chiave come campo password vuoto.
:::

:::tip
Se la modalità whitelabel non si attiva, controlla l'estensione `sodium` e conferma che il nome host del sito corrisponda al modello di dominio della licenza.
:::

## Vedi anche {/* #see-also */}

- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
- [Aggiornamenti](../updates/01-updates.md)
- [Utenti e gruppi di utenti](../users-usergroups/01-users-and-usergroups.md)
