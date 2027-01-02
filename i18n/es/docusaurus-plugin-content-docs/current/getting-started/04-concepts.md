---
title: "Cómo funciona phpwcms"
description: "Conoce los componentes básicos de un sitio web phpwcms: niveles de estructura, artículos, partes de contenido, plantillas, archivos, idiomas y usuarios."
sidebar_position: 4
---

# Cómo funciona phpwcms

Un sitio web phpwcms se construye con unas pocas piezas sencillas. Cuando las conoces, cada página y cada entrada del menú del backend tienen sentido. Esta página explica las piezas y cómo encajan entre sí.

## Los componentes básicos {/* #the-building-blocks */}
| Pieza | Qué es | Dónde se trabaja |
| ---- | ---------- | -------------------- |
| **Nivel de estructura** | Una página o sección de la navegación. Los niveles forman un árbol; la página de inicio es el nivel superior. | [Árbol de estructura](../editor/structure/01-structure-tree.md) |
| **Artículo** | El contenido de una página. Cada artículo pertenece a un único nivel de estructura. Un nivel puede contener varios artículos. | [Artículos](../editor/articles/01-create-article.md) |
| **Parte de contenido** | Un bloque dentro de un artículo: texto con imagen, bloque de texto enriquecido, galería, formulario, lista de productos de la tienda, etc. Los artículos apilan partes de contenido de arriba abajo. | [Partes de contenido](../editor/content-parts/index.md) |
| **Archivo** | Una imagen, documento u otra subida. Las partes de contenido hacen referencia a archivos del centro de archivos. | [Archivos e imágenes](../editor/files-images/01-file-center.md) |
| **Plantilla** | El layout de la página y el marcado de las partes de contenido. Las plantillas deciden dónde aparecen las partes de contenido en la página. | [Plantillas](../integrator/templates/01-template-system.md) |
| **Usuario y grupo de usuarios** | Las cuentas del backend y sus permisos. Los grupos de permisos deciden qué menús y acciones ve un usuario. | [Usuarios y grupos de usuarios](../administrator/users-usergroups/01-users-and-usergroups.md) |
| **Módulo** | Funcionalidad opcional como tienda, calendario, newsletter, glosario, anuncios de banner o estadísticas. | [Módulos](../editor/modules/01-shop.md) |

## Del nivel a la página {/* #from-level-to-page */}
1. Un visitante abre una dirección web, por ejemplo la dirección del nivel **Noticias**.
2. phpwcms busca el nivel de estructura y muestra sus artículos. Qué artículos aparecen y en qué orden depende de los ajustes del nivel o del [árbol de estructura](../editor/structure/01-structure-tree.md).
3. Para un artículo, phpwcms reúne los detalles del artículo (título, subtítulo, alias, fechas, estado) y sus [partes de contenido](../editor/content-parts/index.md) en orden.
4. Un layout de página y un conjunto de plantillas dan a la página su marco: cabecera, navegación, columna principal, columnas laterales y pie. La columna principal suele mostrar las partes de contenido principales del artículo.
5. Se resuelven las etiquetas de reemplazo y el marcado de idioma, y la página terminada se envía al navegador.

:::tip
No necesitas entender las plantillas para crear contenido. Como editor trabajas con niveles de estructura, artículos y partes de contenido; la plantilla decide cómo se ve el resultado.
:::

## Roles y backend {/* #roles-and-the-backend */}
El menú del backend es el mismo para todos los usuarios, pero lo que ves depende de tu grupo de usuarios:

- **Editores**: crean y editan niveles de estructura, artículos, partes de contenido, archivos y entradas de módulos.
- **Administradores**: gestionan usuarios, grupos de usuarios, almacenamiento de archivos, procesamiento de imágenes, SEO, ajustes de caché, marca whitelabel, actualizaciones y los módulos del backend.
- **Integradores**: crean y personalizan plantillas, layouts, etiquetas de reemplazo y scripts de frontend.

## A dónde ir ahora {/* #where-next */}
- Sigue el tutorial práctico: [Crear tu primera página](05-first-page.md).
- Familiarízate con la interfaz: [Recorrido por el backend](03-backend-tour.md).
- Ve a tu rol: [Editor](../editor/index.md), [Administrador](../administrator/index.md), [Integrador](../integrator/index.md).
