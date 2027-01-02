---
title: Sistema de plantillas
description: Aprende cómo phpwcms ensambla páginas del frontend a partir de plantillas de layout, layouts de página, conjuntos de plantillas y plantillas de partes de contenido.
sidebar_position: 1
---

# Sistema de plantillas

phpwcms separa el layout de página del contenido. Cada página del frontend se ensambla a partir de una plantilla de layout, un layout de página y las plantillas de las partes de contenido de la página.

![Vista general de plantillas en el backend de phpwcms](/img/manual/es/template-system/01-templates.webp)

## Bloques de construcción {/* #building-blocks */}

| Pieza | Finalidad | Gestionada en |
| --- | --- | --- |
| Plantilla de layout | Contiene el esqueleto HTML, los textos de bloque, CSS, JavaScript y ajustes de seguimiento | **Diseño** → **Plantillas** |
| Layout de página | Define cómo se ensamblan los bloques y cuán ancho o estilizado es cada bloque | **Diseño** → **Composición de página** |
| Conjunto de plantillas | Proporciona plantillas alternativas y CSS/JS de framework para toda una plantilla de layout | Selector **Conjunto de plantillas** de la plantilla de layout |
| Plantilla de parte de contenido | Controla el marcado de una parte de contenido | Selector de plantilla del diálogo de parte de contenido |

Se requieren tanto una plantilla de layout como un layout de página. Si no existe ningún layout de página, el frontend no puede ensamblar la página.

## Cómo se ensambla una página {/* #how-a-page-is-assembled */}

1. El nivel de estructura abre un artículo.
2. La plantilla de layout proporciona los textos de bloque para cabecera, principal, izquierda, derecha, pie, bloques personalizados y el bloque de error.
3. Los textos de bloque contienen etiquetas de layout como `{HEADER}`, `{LEFT}`, `{CONTENT}`, `{RIGHT}` y `{FOOTER}`.
4. Las partes de contenido asignadas a un bloque aterrizan en la etiqueta correspondiente.
5. Cada parte de contenido se renderiza mediante su plantilla de parte de contenido seleccionada.
6. El layout de página decide el modo de renderizado y las dimensiones de los bloques alrededor de los textos de bloque.

La asignación de bloque de la parte de contenido usa el selector de bloque del diálogo de parte de contenido. Los nombres reservados `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` y `SYSTEM` no se pueden usar como nombres de bloque personalizados.

## Plantilla de layout y layout de página {/* #layout-template-and-page-layout */}

La plantilla de layout contiene textos de bloque editables. Escribes las extensiones de cabecera HTML y el contenido de los bloques de cabecera, principal, izquierda, derecha, pie y error en el editor de plantillas.

El layout de página contiene las reglas de ensamblaje. Selecciona el renderizado personalizado, de tabla o div y almacena anchos, colores, fondos y clases por bloque. En el modo de renderizado personalizado, los textos de bloque se generan tal como se escriben. En los modos de tabla y div, el layout de página envuelve los bloques en una estructura de columnas fija.

## Dónde residen las plantillas {/* #where-templates-live */}

Todas las plantillas residen en el directorio `template/` de la instalación:

| Ubicación | Contenido |
| --- | --- |
| `template/sets/<slug>/` | Conjuntos de plantillas autocontenidos con `tmpl/`, `custom/`, `css/`, `js/`, `img/`, `vendor/` y `module/` opcional |
| `template/inc_cntpart/<type>/` | Plantillas de partes de contenido del sitio; los archivos aquí prevalecen sobre los archivos del conjunto |
| `template/inc_settings/template_default/` | Archivos de sobrescritura para valores predeterminados de plantilla |
| `template/inc_cntpart/template-sections/` | Archivos de texto que pueden reemplazar textos de bloque en la plantilla de layout |
| `template/inc_css/` | Hojas de estilos seleccionables en la plantilla de layout |
| `template/inc_js/` | Scripts de frontend específicos del sitio |
| `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` | Scripts de hook de frontend |
| `template/lib/` | Bibliotecas incluidas para el marcado de plantilla |

Los directorios del sitio como `template/inc_cntpart/` y `template/inc_settings/template_default/` permanecen fuera de los conjuntos de plantillas. Tus personalizaciones sobreviven a las actualizaciones de conjuntos.

## Conjuntos de plantillas y alternativas {/* #template-sets-and-fallbacks */}

Cada plantilla de layout selecciona un conjunto de plantillas. El conjunto proporciona recursos de framework y plantillas alternativas para partes de contenido que no tienen una plantilla explícita.

El orden de alternativa para una plantilla de parte de contenido es:

1. La plantilla seleccionada: un nombre cualificado por conjunto `<set>:<name>` se resuelve a `custom/cntpart/<type>/<name>` de ese conjunto. Un nombre no cualificado se resuelve a `template/inc_cntpart/<type>/<name>`, después a `custom/cntpart/<type>/<name>` del conjunto activo.
2. La alternativa del conjunto activo `custom/tmpl/<name>.tmpl`, después `tmpl/<name>.tmpl`.
3. La alternativa del conjunto heredado `sets/legacy/custom/tmpl/<name>.tmpl`, después `sets/legacy/tmpl/<name>.tmpl`.
4. El marcado mínimo integrado del renderizador, cuando existe uno.

Si un nivel de estructura no tiene plantilla de layout asignada, se usa la plantilla marcada como predeterminada. Si la plantilla de layout no hace referencia a ningún layout de página, se usa el layout de página marcado como predeterminado.

## Conjunto de plantillas predeterminado {/* #default-template-set */}

El conjunto predeterminado es `bootstrap-5`. Incluye Bootstrap 5 y Bootstrap Icons y trae plantillas alternativas para todas las partes de contenido.

El conjunto `legacy` contiene las plantillas alternativas originales sin recursos de framework. Las plantillas de layout existentes sin un conjunto seleccionado se resuelven a `legacy`.

Las instalaciones nuevas crean plantillas de layout a partir de los preajustes de layout de página de los conjuntos seleccionados durante la configuración. Los preajustes `Full width`, `Left sidebar` y `Right sidebar` cubren los layouts comunes.

## Comprobar la asignación de una página {/* #check-the-assignment-of-a-page */}

1. Abre **Diseño** → **Composición de página** y verifica que existe un layout de página predeterminado.
2. Abre **Diseño** → **Plantillas** y selecciona la plantilla de layout.
3. Comprueba los campos **Composición** y **Conjunto de plantillas**.
4. Abre el nivel de estructura y comprueba la plantilla seleccionada.
5. Abre un artículo y verifica el bloque y la plantilla de cada parte de contenido.

## Páginas relacionadas {/* #related-pages */}

- [Layout de página](02-layout-templates.md)
- [Conjuntos de plantillas](03-template-sets.md)
- [Valores predeterminados de plantillas](04-template-defaults.md) — `$template_default`, archivos de sobrescritura y el array de ajustes
- [Editor de plantillas](../template-editor/01-template-editor.md)
- [Etiquetas de layout](../layout-tags/01-layout-tags.md)
