---
version: alpha
name: CSS Token Studio
description: Generador de paletas accesibles WCAG 2.2 AA/AAA y exportador de tokens CSS, Tailwind v4 y JSON sin dependencias.
colors:
  primary: "#0E5A6B"
  ink: "#1B1A17"
  ink-soft: "#5C5750"
  paper: "#F1EEE9"
  surface: "#FFFFFF"
  line: "#D7D1C7"
  control-border: "#7A746B"
  success: "#1E6B3C"
  warning: "#8C5A00"
  danger: "#B3261E"
typography:
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.5
  heading:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.4rem, 1.2rem + 0.9vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
  figure:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.35rem, 1.15rem + 0.8vw, 1.75rem)"
    fontWeight: 700
    fontFeature: "'tnum', 'lnum'"
rounded:
  control: 10px
  container: 16px
  pill: 999px
spacing:
  base: 8px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    height: 44px
---

## Overview
**Brief**
- Sujeto y persona usuaria: Disenadores de interfaces y desarrolladores frontend que necesitan validar contraste WCAG 2.2 y exportar tokens de color listos para produccion.
- Tarea principal: Ajustar fondo, superficie, tinta y acento; verificar la matriz de contraste en vivo; corregir pares reprobados con un clic y copiar el codigo CSS/Tailwind/JSON.
- Dispositivo principal: Escritorio (1280 px) y movil vertical (375 px).
- Modo de trabajo: Operar (herramienta de trabajo modular con cifras tabulares y estados claros).
- Tono (3 adjetivos): Preciso, calido, tecnico.
- Antitono (3 adjetivos): Neon-oscuro, recargado, decorativo.
- Restricciones: Cero emojis, cero dependencias externas o CDN, WCAG 2.2 AA (>= 4.5:1 texto normal, >= 3:1 bordes y texto grande), `prefers-reduced-motion`.

**Direccion visual elegida:** 7. Mesa de trabajo calida, porque ofrece un lienzo neutro calido (`#F1EEE9`) con superficies blancas amplias (`#FFFFFF`, radio `16px`) y acento petroleo (`#0E5A6B`) que no compite con la paleta que el usuario esta editando en la vista previa.
**Descartadas:**
1. 8. Cuaderno de color: descartada porque ya se utilizo en `portfolio-editorial-template` (regla de no repetir direccion) y sus bloques pastel teñidos interferirian con la evaluacion visual de colores personalizados.
2. 6. Funcional crudo: descartada porque resulta demasiado aspera para una herramienta abierta destinada a publicarse en GitHub Pages.

**Palancas de riqueza visual aplicadas:**
1. Contexto en cada cifra: cada ratio de contraste incluye nivel (`AAA`, `AA`, `Falla`) y umbral minimo.
2. Variedad de visualizacion: matriz de pares WCAG, escala de 9 pasos (50-900) del acento, vista previa interactiva en vivo y bloque de codigo con pestanas.
3. Ritmo de modulos: columna de controles y presets a la izquierda + area de resultados y exportacion a la derecha.
4. Iconos con funcion: familia SVG de trazo 1.5 px para copiar, intercambiar tema, restablecer y corregir contraste.
5. Estados con personalidad: boton "Ajustar a AA" automatico cuando un par no alcanza 4.5:1, confirmacion inline al copiar y validacion de hex invalido.

**Composicion ASCII elegida (sobre layout apilado vertical):**
Elegimos dos columnas en escritorio (controles a la izquierda, vista previa + matriz + codigo a la derecha) para ver el impacto de cada ajuste sin hacer scroll constante.
```
+-------------------------------------------------------------+
| CSS Token Studio           [Presets]   [Restablecer]        |
+----------------------+--------------------------------------+
| Controles de Color   | Vista previa en vivo (con tus tokens)|
| - Fondo / Superficie | +----------------------------------+ |
| - Tinta / Tinta suave| | Tarjeta + Boton + Alerta         | |
| - Acento / Semant.   | +----------------------------------+ |
| - Escala 50..900     | Matriz de contraste WCAG 2.2         |
|                      | Exportar: [CSS] [Tailwind v4] [JSON] |
+----------------------+--------------------------------------+
```

## Colors
- Fondo `#F1EEE9`, Superficie `#FFFFFF`, Tinta `#1B1A17` (17.40:1 sobre superficie), Tinta suave `#5C5750` (7.16:1 sobre superficie), Acento `#0E5A6B` (7.80:1 sobre superficie), Borde de control `#7A746B` (4.63:1 sobre superficie).

## Typography
- Interfaz y titulares: `Figtree` (400, 600, 700, SIL Open Font License 1.1, alojada localmente en `fonts/`).
- Codigos HEX y exportacion: `JetBrains Mono` (400, 600, SIL Open Font License 1.1, alojada localmente en `fonts/`).
- Cifras con `tabular-nums lining-nums` en todos los ratios de contraste. Nada menor a 14 px (`0.875rem`).

## Layout
- Ancho maximo 1200 px, padding 16 px en movil y 28 px en escritorio.

## Elevation & Depth
- Superficies blancas separadas del fondo `#F1EEE9` mediante borde sutil `1px solid #D7D1C7` y sombra unica de `0 1px 2px rgba(27, 26, 23, 0.05)`.

## Shapes
- Radio `16px` en modulos, `10px` en controles y `999px` en pastillas de estado WCAG.

## Components
- Selectores sincronizados (color picker + input hex validado), tarjetas de par WCAG con accion de auto-ajuste AA, pestanas `role="tab"` para formato de salida.

## Do's and Don'ts
- Hacer: calcular luminancia relativa segun la formula oficial WCAG 2.2.
- No hacer: usar emojis ni mostrar valores hex invalidos sin aviso.
