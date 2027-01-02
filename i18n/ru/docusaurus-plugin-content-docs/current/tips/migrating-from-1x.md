---
title: Переход с phpwcms 1.x
description: "Сопоставление старых путей, тегов и возможностей phpwcms 1.x с phpwcms 2.x: расположение файлов, устаревшие теги замены, встроенный PHP, изменения редактора и модули."
sidebar_position: 6
---

# Переход с phpwcms 1.x

Большинство старых советов сообщества, страниц вики и ответов форума описывают phpwcms 1.x. Прежде чем следовать любому из них, проверьте эту страницу: пути переместились, некоторые теги замены устарели, а встроенный PHP отключён по умолчанию. Здесь старый мир сопоставлен с phpwcms 2.x.

## Старый путь, новый путь {/* #old-path-new-path */}
| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` для существующих макетов; новые макеты используют набор шаблонов |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` и `content/images/` для миниатюр | `content/images/` для сгенерированных изображений; `filearchive/` для загруженных файлов |
| `content/tmp/`, `content/log/`, `content/cache/` | Каталог частного хранилища: `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Каталог частного хранилища: `storage_path/form/` |
| URL `image_resized.php` | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (устаревшие URL переписываются при выводе) |
| Пользовательские скрипты в `config/phpwcms/` | Храните скрипты в `template/inc_script/`; в `include/config/` не должно быть ничего, кроме файлов конфигурации |

Руководство по миграции в репозитории описывает обновление базы данных и файлов: [Обновления](../administrator/updates/01-updates.md).

## Теги замены и встроенный PHP {/* #replacement-tags-and-inline-php */}
- **Устаревшие теги навигации и изображений** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — выводятся, только если включён `enable_deprecated`. Не включайте его в рабочем окружении. Замените их на `{NAV_LIST_UL}`, шаблоны частей контента и части контента изображений. См. [Теги замены](../integrator/replacement-tags/01-overview.md).
- **Старые вспомогательные скрипты**, такие как `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` и `[downloadx…]`, — это пользовательские скрипты из вики. Их возможности встроены: `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` и `[download=ID]`.
- **Встроенный PHP в содержимом** — `[PHP]…[/PHP]`, `{PHP:file}` и `{PHPVAR:…}` отключены по умолчанию. Они выполняются, только если в `conf.inc.php` заданы одновременно `allow_cntPHP_rt = 1` и `enable_inline_php = true`. `enable_inline_php` предоставляет полное выполнение PHP всем, кто может редактировать содержимое; никогда не включайте его на сайте с несколькими редакторами. Вместо этого используйте шаблон части контента или скрипт фронтенда.
- **Внешние включения** — `{URL:…}` требует `enable_url_rptag = true`. Удалённые включения через `{PHP:…}` требуют `allow_remote_URL = 1`. Оба параметра отключены по умолчанию.
- **Теги даты** — `{DATEX_…}` был пользовательским скриптом. Используйте встроенные `{DATE:<format>}` и `{NOW:<format>}`.
- **Правка CSS шаблона в бэкенде** — редактор CSS в бэкенде удалён. Редактируйте файлы CSS в `template/inc_css/` или в активном наборе шаблонов и выбирайте их в шаблоне макета.

## Изменения редактора {/* #editor-changes */}
- Редактор WYSIWYG по умолчанию — **TinyMCE 8**. CKEditor 4 по-прежнему доступен как устаревший редактор в профиле пользователя. FCKeditor удалён; старые советы по настройке FCK не применимы.
- Браузер файлов и изображений редактора открывает файловый центр phpwcms через `filebrowser.php` и `articlebrowser.php`. Это по-прежнему управляется устаревшим именем настройки `FCK_FileBrowser`.
- Завершающие пустые абзацы и переносы строк редактора удаляются при сохранении с помощью `wysiwyg_strip_trailing`.
- Старый генератор форм электронной почты устарел. Используйте текущую [часть контента Form](../editor/content-parts/25-form.md).

## Изменившиеся ключи конфигурации {/* #configuration-keys-that-changed */}
| Старый ключ | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) и `library_path` |
| `compress_page` | Удалён; сжатие gzip и Brotli выполняет веб-сервер |
| `gt_mod` и модуль Graphical Text | Удалены; `{GT:…}` больше не существует |
| `phpmyadmin` | Удалён; используйте инструмент базы данных вашего хостинга |
| `cache_enabled`, `cache_timeout`, таблица `phpwcms_cache` | Таблицы кэша страниц нет. `cache_timeout` отправляет только HTTP-заголовки кэширования. См. [Кэш и производительность](../administrator/cache-performance/01-cache-performance.md) |
| `allow_cntPHP_rt` сам по себе для встроенного PHP | Требуется также `enable_inline_php = true`; не рекомендуется |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Оставьте `site` пустым для автоопределения; задайте `trusted_hosts` для нескольких доменов |
| Правка `conf.indexpage.inc.php` вручную | Редактируйте уровень Home в бэкенде; файл является его отражением |
| `enable_deprecated = true` для восстановления возможностей | Не включайте; переходите на текущие теги |

## Модули и дополнения {/* #modules-and-add-ons */}
Модули сообщества и дополнения из вики эпохи 1.x несовместимы с 2.x. Поставляемые модули — магазин, календарь, рассылка, реклама, адресная книга, глоссарий, журнал SEO, статистика и импорт лент — настраиваются в бэкенде в разделе **Modules**; см. [Модули администратора](../administrator/modules/index.md).

## Примеры скриптов фронтенда {/* #frontend-script-examples */}
Старые фрагменты из вики и форума, которые клали файл в `include/inc_script/frontend_init/` или `frontend_render/`, всё ещё описывают правильную идею. В 2.x:

- Папки называются `template/inc_script/frontend_init/` и `template/inc_script/frontend_render/`.
- Многие некогда популярные фрагменты теперь поставляются как готовые примеры в подпапках `disabled/`. Прежде чем переносить код, проверьте [рецепты скриптов фронтенда](frontend-scripts.md).
- MooTools и `initMootools()` больше не существуют; наборы шаблонов приносят собственный JavaScript фреймворка или нативные элементы `<details>`.

## Требования к PHP {/* #php-requirements */}
Каждая ветка phpwcms рассчитана на одно поколение PHP:

| phpwcms | PHP |
| --- | --- |
| 2.0.x (текущая разработка) | 8.5 или новее |
| 1.12.x (стабильная) | 8.2 или новее |
| 1.9.x (устаревшая) | 7.4 или новее |

Сервер на более старом PHP не может запустить 2.x. Сначала обновите PHP или оставайтесь на соответствующей ветке. Исторические советы 1.x об ошибках обновления PHP 5.5 или 5.6 больше не применимы.

## Что вы изучили {/* #what-you-learned */}
- Куда переместились файлы, конфигурация и значения шаблонов по умолчанию из 1.x.
- Какие старые теги замены и вспомогательные скрипты заменены встроенными возможностями.
- Почему встроенный PHP и режим устаревших возможностей должны оставаться отключёнными.
- Какие изменения редактора и модулей важны при миграции содержимого.

## Следующие шаги {/* #next-steps */}
- [Устранение неполадок](troubleshooting.md)
- [Обновления](../administrator/updates/01-updates.md)
- [Конфигурация и окружение](../getting-started/07-configuration.md)
