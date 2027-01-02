---
title: Procesamiento de imágenes
description: Configura el motor gráfico, la calidad de imagen, la salida WebP y las extensiones multimedia en phpwcms.
sidebar_position: 1
---

# Procesamiento de imágenes

phpwcms genera imágenes redimensionadas y recortadas bajo demanda a partir de los originales subidos. El motor gráfico y la calidad de salida son ajustes de configuración. Edítalos en **Sistema → Configuración**, en el grupo **Imágenes y multimedia**.

![El grupo de ajustes Images & media en la página Configuration](/img/manual/es/image-processing/01-images-media.webp)

## Ajustes principales {/* #core-settings */}

Abre **Sistema → Configuración** y despliega **Imágenes y multimedia**:

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `image_library` | `GD2` | Motor gráfico. Selecciónalo en la lista de opciones. |
| `library_path` | vacío | Directorio de binarios para motores de línea de comandos como ImageMagick, GraphicsMagick o NetPBM. No es necesario para GD2 o Imagick. |
| `jpg_quality` | `85` | Calidad de salida JPEG de 25 a 100. |
| `webp_enable` | `1` | Entrega las imágenes redimensionadas como WebP cuando el navegador lo admite. El archivo original permanece sin cambios. |
| `webp_quality` | `85` | Calidad de salida WebP. |
| `resize_animated_gif` | `true` | Redimensiona los fotogramas de GIF animados. Esto puede hacer que los archivos sean más grandes. |
| `sharpen_level` | `1` | Nitidez de 0 (desactivado) a 5 (extra nítida). Solo se aplica a ImageMagick, GraphicsMagick e Imagick. GD2 lo ignora. |
| `imgext_disabled` | vacío | Tipos de imagen separados por comas que se excluyen del procesamiento, por ejemplo `pdf,ps`. |
| `multimedia_ext` | lista | Extensiones de archivo separadas por comas que el explorador de archivos trata como entradas multimedia. |

Cambia los valores y haz clic en **Guardar valores**.

## Motores gráficos {/* #graphics-engines */}

| Motor | Requisito | Notas |
| --- | --- | --- |
| `GD2` | Extensión GD de PHP | Predeterminado. Maneja JPG, GIF, PNG, WebP y AVIF cuando GD admite AVIF. Sin nitidez. No puede leer fuentes TIFF, PSD, PDF, EPS ni AI. |
| `Imagick` | Extensión Imagick de PHP | Recomendado cuando está instalado. Maneja todos los formatos comunes. |
| `ImageMagick` | Herramienta de línea de comandos ImageMagick | Define `library_path` en el directorio de binarios. |
| `GraphicsMagick` o `GM` | Herramienta de línea de comandos GraphicsMagick | Define `library_path` en el directorio de binarios. |
| `NetPBM` | Herramientas de línea de comandos NetPBM | Define `library_path` en el directorio de binarios. |

Imagick tiene la recomendación de mayor prioridad, seguido de ImageMagick, GraphicsMagick y GD2.

## Compatibilidad de formatos de origen {/* #source-format-support */}

| Origen | GD2 | ImageMagick, GraphicsMagick, Imagick |
| --- | --- | --- |
| JPG, PNG, GIF, WebP, AVIF, SVG | Compatible | Compatible |
| TIFF, PSD, BMP, TGA, ICO y similares | No compatible | Convertido a JPG |
| EPS, PS, AI, PDF | No compatible | Renderizado a PNG. Requiere Ghostscript y una política que permita el acceso de lectura. |

Añade una extensión a `imgext_disabled` cuando esos tipos de origen no deban procesarse como imágenes.

## Aplicar nuevos ajustes de imagen {/* #apply-new-image-settings */}

1. Abre **Sistema → Configuración** y cambia los valores en **Imágenes y multimedia**.
2. Haz clic en **Guardar valores**.
3. Abre **Sistema → Vaciar caché de imágenes**.
4. Confirma el diálogo.

El vaciado elimina únicamente los archivos redimensionados y recortados generados. Los originales subidos permanecen en el almacenamiento de archivos. Los nuevos tamaños se generan en la siguiente petición.

## Alias de imágenes {/* #image-aliases */}

**Administración → Alias de imágenes** enumera los archivos de imagen sin alias. Úsalo para generar alias por lotes a partir de los nombres de archivo, opcionalmente con un prefijo. Los alias siguen siendo editables por archivo en el centro de archivos.

:::note
- El límite de memoria de PHP afecta al redimensionado con GD2. Auméntalo cuando las imágenes grandes no se procesen.
- `imgext_disabled` es una lista de extensiones de archivo. Separa los valores con comas y no añadas espacios.
- Los motores de línea de comandos necesitan que `library_path` configurado apunte al directorio que contiene los binarios.
:::

:::tip
- Si los colores se ven mal con motores basados en ImageMagick, intenta cambiar el espacio de color de la imagen a SRGB.
- La caché de imágenes almacena un archivo por cada combinación de tamaño, recorte, calidad, nitidez y espacio de color. Cambiar un valor no actualiza los archivos existentes en caché hasta que vacías la caché.
:::

## Véase también {/* #see-also */}

- [Almacenamiento de archivos](../file-storage/01-file-storage.md)
- [Caché y rendimiento](../cache-performance/01-cache-performance.md)
- [Panel de administración](../admin-panel/01-admin-panel.md)
