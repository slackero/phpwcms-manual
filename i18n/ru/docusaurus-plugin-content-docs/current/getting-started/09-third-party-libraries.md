---
title: Сторонние библиотеки
description: Библиотеки, фреймворки и клиентские ресурсы с открытым исходным кодом, включённые в phpwcms, их лицензии и страница About в бэкенде.
sidebar_position: 9
---

# Сторонние библиотеки

phpwcms основан на библиотеках с открытым исходным кодом. Здесь перечислены основные пакеты; полные тексты лицензий поставляются вместе с их файлами, страница **About** в бэкенде содержит список благодарностей, а README репозитория повторяет этот список.

Страница **About** в бэкенде по адресу `phpwcms.php?do=about` показывает установленную версию, дату выпуска, ревизию и сведения о включённых библиотеках.

## Пакеты бэкенда и PHP {/* #backend-and-php-packages */}
| Библиотека | Назначение | Лицензия |
| --- | --- | --- |
| AntiXSS | Фильтрация XSS для HTML, предоставляемого пользователями | MIT |
| CommonMark | Парсер Markdown | BSD-3-Clause |
| Guzzle | HTTP-клиент и реализация PSR-7 | MIT |
| HTML Purifier | Соответствующий стандартам фильтр и очиститель HTML | LGPL-2.1+ |
| Html2Text | Преобразует HTML в обычный текст | GPL-2.0+ |
| IDNA Convert | Кодер и декодер интернационализированных доменных имён | LGPL-2.1+ |
| MediaWiki Components | Классы чтения IPTC и SVG | GPL-2.0 |
| mPDF | Дополнительный механизм экспорта PDF для `?print=2` (`enable_pdf = 1`); Composer или `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client and Microsoft Entra ID provider | Клиент OAuth 2.0 с провайдерами Google и Entra ID для почтовых учётных записей | MIT |
| PHPMailer | Создание и отправка писем с поддержкой XOAUTH2 | LGPL-2.1 |
| PhpSpreadsheet | Чтение и запись файлов электронных таблиц | MIT |
| Portable UTF-8 | Преобразование кодировок, проверка UTF-8 и создание псевдонимов | MIT / Apache-2.0 |
| Google2FA and BaconQrCode | Двухфакторная аутентификация (TOTP) и создание QR-кодов | MIT / BSD-2-Clause |
| SimplePie | Парсер лент RSS и Atom | BSD-3-Clause |
| SVG Sanitize | Очистка и санитизация SVG | GPL-2.0+ |
| Symfony Polyfills | Совместимость с PHP 8 и полишил `strftime()` | MIT |
| Textile Parser | Парсер разметки Textile | BSD-3-Clause |
| UniversalFeedCreator | Создание лент RSS, Atom и OPML | LGPL-2.1+ |
| ZipStream-PHP | Потоковый генератор zip-архивов | MIT |

## Библиотеки фронтенда и клиентские ресурсы {/* #frontend-libraries-and-client-assets */}
| Библиотека | Назначение | Лицензия |
| --- | --- | --- |
| Ace Editor | Браузерный редактор кода и шаблонов | BSD-3-Clause |
| Bootstrap 5 | Интерфейс бэкенда и фреймворк набора шаблонов `bootstrap-5` | MIT |
| Bootstrap Icons | Набор SVG-значков | MIT |
| CKEditor | Устаревший визуальный редактор WYSIWYG | GPL / LGPL / MPL |
| CookieConsent | Баннер согласия на использование файлов cookie | MIT |
| Day.js | Интернационализированная работа с датами | MIT |
| Dropzone | Загрузка файлов перетаскиванием | MIT |
| exif-js | Клиентское средство чтения метаданных EXIF | MIT |
| Flag Icons | SVG-значки флагов для выбора языка | MIT |
| Flatpickr | Выбор даты и времени | MIT |
| Font Awesome Free | Библиотека векторных значков | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Просмотр изображений и медиа в лайтбоксе | MIT |
| jQuery | Основная библиотека JavaScript | MIT |
| SimpleGMaps | Интеграция Google Maps | MIT |
| SortableJS | Списки с перетаскиванием и изменением порядка | MIT |
| Splide | Слайдер и карусель | MIT |
| SWFObject | Средство встраивания Flash для устаревших частей контента | MIT |
| TinyMCE | Визуальный редактор форматированного текста по умолчанию | MIT |
| Tom Select | Элемент выбора с автодополнением | Apache-2.0 |
| Video.js | HTML5-видеоплеер | Apache-2.0 |

## Фреймворки наборов шаблонов {/* #template-set-frameworks */}
Наборы шаблонов включают файлы фреймворков и файлы лицензий в `template/sets/<slug>/vendor/`. Список наборов и их лицензии см. в разделе [Наборы шаблонов](../integrator/templates/03-template-sets.md).

## См. также {/* #see-also */}
- [Установка phpwcms](01-install.md)
- [Наборы шаблонов](../integrator/templates/03-template-sets.md)
- [Структура каталогов](08-directory-structure.md)
