---
title: Formularz
description: Buduj formularz z konfigurowalnych pól i wysyłaj lub zapisuj przesłane wartości.
sidebar_position: 25
---

# Formularz

Użyj części treści **Formularz**, aby zbudować formularz z konfigurowalnych pól. phpwcms sprawdza dane wejściowe, wysyła wartości e-mailem do jednego lub więcej odbiorców i może zapisywać każde przesłanie do pobrania.

![Formularz części treści Form](/img/manual/pl/form/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
Formularz ma pięć kart.

### Odbiorca i nowa wiadomość {/* #recipient--new-message */}
| Pole | Przeznaczenie |
| --- | --- |
| Subject | Temat e-maila. Dodaj pole formularza, aby umieścić jego wartość w temacie. Pozostaw puste, aby użyć domyślnego tematu. |
| Recipient | Adres lub adresy e-mail oddzielone `;` albo pole Email formularza, którego wartość staje się odbiorcą. |
| From email | Adres używany jako nadawca: adres, adres systemowy albo pole Email formularza. |
| From name | Nazwa używana jako nadawca: twój tekst, nazwa systemowa albo pole formularza. |
| Copy to | Wyślij także kopię. Wybierz pole formularza, które otrzymuje kopię, albo wpisz stałe adresy oddzielone `;`. Pole **Pole wyboru (kopia e-mail wł./wył.)** pozwala odwiedzającemu zrezygnować z kopii. |
| Email of recipient must be different from sender | Odrzucaj przesłanie, gdy adres kopii jest równy adresowi odbiorcy. |

### Teksty {/* #texts */}
| Pole | Przeznaczenie |
| --- | --- |
| Startup text (Default) | Tekst wyświetlany nad formularzem do czasu jego przesłania. Wybierz Text albo HTML. |
| On success | Wiadomość wyświetlana po prawidłowym przesłaniu albo cel przekierowania. Wybierz Text, HTML lub Redirect. |
| On error | Wiadomość wyświetlana po nieudanym sprawdzeniu albo cel przekierowania. Wybierz Text, HTML lub Redirect. |

### Formularz {/* #form */}
| Pole | Przeznaczenie |
| --- | --- |
| Alignment | Layout etykiet: etykiety po lewej w wierszach tabeli, etykiety nad polami, nowoczesny layout albo własny layout HTML. |
| Form class | Opcjonalna klasa CSS formularza. |
| Label wrap | Znaki otaczające tekst etykiety. |
| Required mark | Znak wyświetlany obok wymaganych pól. |
| Error class | Klasa CSS komunikatów błędów pola. |
| Novalidate | Wyłącz wbudowane sprawdzanie formularzy w przeglądarce. |
| PHP validation | Nazwa własnej funkcji walidacji. |
| Form fields | Twoje pola. Użyj **Dodaj pole**, aby dodać kartę pola, oraz **Rozwiń wszystko** lub **Zwiń wszystko**, aby otworzyć albo zamknąć wszystkie karty. |

Każda karta pola ma **Typ**, **Nazwa**, **Etykieta**, ustawienia rozmiaru i maksimum, **Wymagana**, **Usunięta**, **Wartość**, **Umieść**, **Tekst błędu**, **CSS Klasa**, **Styl CSS** oraz uchwyt sortowania.

Dostępne typy pól to **Text (jedno-liniowy)**, **E-mail**, **Telefon**, **URL (adres www)**, **Numer**, **Data**, **Czas**, **Wybór koloru**, **Suwak**, **Tekst (wielo-liniowy)**, **Tekst (specjalny)**, **Ukryty**, **Hasło**, **Wybierz menu e-mail**, **Wybór menu**, **Wybierz menu kraju**, **Lista menu**, **Nowości**, **Pole wyboru**, **Pole wyboru (kopia e-mail wł./wył.)**, **Pole wyboru**, **Plik**, **ReCAPTCHA**, **ReCAPTCHA niewidoczny**, **Kod captcha**, **Obraz captcha**, **Ochrona spamowa**, **Przycisk wysyłający**, **Przycisk resetujący**, **Przerwa** i **Tekst pomiędzy**.

W polach menu, pola wyboru, przycisków opcji i listy wpisz jedną opcję w wierszu w postaci `label-|-value`. Wartość jest opcjonalna i domyślnie równa się etykiecie.

### Szablon {/* #template */}
| Pole | Przeznaczenie |
| --- | --- |
| Custom HTML | Pełny layout dla trybu wyrównania **Własne**. Menu symboli zastępczych wstawia tagi `{Field}`, `{ERROR:Field}` i `{LABEL:Field}`. |
| Recipient template | Treść e-maila do odbiorcy. Wybierz Text albo HTML. |
| Copy template | Treść e-maila z kopią. Zaznacz pole, aby ponownie użyć e-maila odbiorcy. |

### Wynik {/* #result */}
| Pole | Przeznaczenie |
| --- | --- |
| Save form results | Zapisuj każde udane przesłanie, aby można było je pobrać. |
| Save user profile data | Pokazuj listę **Zapisz pole** przy polach i zapisuj wartości w profilach użytkowników frontendu. |
| Disable form tracking | Pomijaj token śledzenia formularza. Zalecane w formularzach wysyłania znajomemu. |
| Download | Pobierz wszystkie zapisane przesłania tego formularza. Przycisk pokazuje liczbę zapisanych wierszy. |
| Delete all results of this form | Usuń wszystkie zapisane przesłania. Tylko dla administratorów. |
| Allow download / API key | Zezwól na publiczne łącze pobierania z kluczem API. |

## Uwagi {/* #notes */}
:::note
Wymagane pola pokazują znak wymagalności i muszą zostać wypełnione. Nieprawidłowe adresy e-mail są odrzucane.
:::

:::note
Pola przesyłania akceptują pliki do podanego rozmiaru i przechowują je prywatnie. E-mail zawiera łącze do pliku zamiast załącznika, chyba że wybierzesz załączanie.
:::

:::note
Pola captcha, **Ochrona spamowa** i pola reCAPTCHA są dozwolone po razie na formularz.
:::

:::note
W tekście **Przy sukcesie** możesz wstawić wartość dowolnego pola formularza za pomocą `{Field}`, anonimizowany adres odwiedzającego za pomocą `{REMOTE_IP}` oraz blok adresu kopii za pomocą `[EMAIL_COPY]…[/EMAIL_COPY]`. Nieznane symbole zastępcze są usuwane. Tekst **Przy błędzie** nie zastępuje wartości pól formularza.
:::

:::note
W treściach e-maili **Recipient template** i **Skopiuj szablon** możesz wstawić wartość dowolnego pola formularza za pomocą `{Field}`, anonimizowany adres odwiedzającego za pomocą `{REMOTE_IP}`, adres strony za pomocą `{FORM_URL}` oraz datę za pomocą `{DATE:format}`. Nieznane symbole zastępcze są usuwane.
:::

:::note
W własnym layoucie HTML tagi `{Field}`, `{LABEL:Field}` i `{ERROR:Field}` wstawiają kontrolkę pola, jej etykietę i jej tekst błędu. Bloki między `[IF_ERROR:Field]` i `[/IF_ERROR]` wyświetlają się tylko wtedy, gdy to pole nie przejdzie sprawdzenia; użyj `[ELSE_ERROR:Field]` i `[/ELSE_ERROR]` w przypadku powodzenia.
:::

:::tip
Dodaj jedno pole **Przycisk wysyłający** na końcu formularza, aby odwiedzający mogli go przesłać.
:::

:::tip
Przy włączonym **Zapisz wyniki formularza** użyj **Pobierz** na karcie **Rezultat**, aby wyeksportować zapisane przesłania.
:::

:::tip
**Zezwól na pobieranie** tworzy publiczne łącze z kluczem API. Użyj **Resetuj**, aby utworzyć nowy klucz, a następnie skopiuj łącze.
:::

## Zobacz także {/* #see-also */}
- [Generator formularza e-mail [stary]](26-email-form-old.md)
- [Newsletter](27-newsletter-cp.md)
- [E-kartka](24-ecard.md)
