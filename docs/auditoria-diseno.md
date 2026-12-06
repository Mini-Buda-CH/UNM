# Auditoría de diseño

Revisión con las guías de ui-ux-pro-max, impeccable, taste-skill y hallmark, sus verificadores automáticos y capturas en 360, 768 y 1280 px.

## Resultado general

- Sin scroll horizontal en ningún ancho.
- Sin errores de consola en la portada.
- Un solo h1 y un solo main.
- Campos con etiqueta. Los checkbox de 24 px viven dentro de una fila de 44 px, así que el área táctil cumple.
- Foco visible con contorno azul de 3 px y reglas para movimiento reducido.

## Aplicado

| Gravedad | Hallazgo | Cambio |
|---|---|---|
| Media | Texto de 13 px en etiquetas, insignias, registro y pie | Subido a 14 px |
| Media | Sin recorte de desbordamiento horizontal | `overflow-x: clip` en html y body |
| Baja | Pistas de la cuadrícula del pie con `1fr` y una imagen | Cambiadas a `minmax(0, 1fr)` |

## Pendiente de la reestructura

| Gravedad | Hallazgo | Cuándo |
|---|---|---|
| Media | Colores escritos fuera de los tokens (`#8b8b8b`, `#2a6600`, `#e5484d`, colores del pie, etc.) | Fase 2, al separar los estilos |

## Sugerencias (no aplicadas, el estilo aprobado se conserva)

| Gravedad | Hallazgo | Nota |
|---|---|---|
| Baja | Blanco puro `#fff` como base y texto | Teñirlo hacia el verde daría más carácter |
| Baja | Etiquetas en mayúsculas con espaciado | Las guías piden minúsculas y sin espaciado en etiquetas y botones |
| Baja | Logo repetido en el pie (marca y grande) | Dejar solo uno |
| Baja | Hueco de unos 130 px entre las tarjetas y el pie en móvil | Reducir el alto mínimo del contenido |
| Baja | El código de sala en mayúsculas con 0.3em | Conviene por legibilidad; mantener |

## Falsos positivos descartados

- Detector de padding apretado en `.legal`: el padding lo da `.site-footer .legal`.
- Entradas de 24 px: son checkbox dentro de filas de 44 px.
