# EDEN — Sistema de marca y dirección de arte v1

## Decisión de identidad

**El logo original se conserva.** Tiene una silueta propia, femenina y editorial; no hace falta una reinvención que atrase el lanzamiento. La mejora es de sistema: se usará el símbolo delicado y el nombre EDEN en versiones limpias, legibles y consistentes.

La marca no debe sentirse como una tienda genérica de lencería ni como un club nocturno. Su lugar es **lujo íntimo contemporáneo**: oscuro, cálido, preciso y seguro de sí mismo.

> Frase de trabajo: **EDEN — para vestir lo que eliges sentir.**

No es un eslogan obligatorio para el logo. Es una guía de tono hasta probar qué frase convierte mejor.

## Paleta final

| Rol | Nombre | Hex | Uso |
|---|---|---:|---|
| Fondo dominante | Obsidiana | `#120E0D` | web oscura, empaques, portada, avatar |
| Fondo claro | Marfil cálido | `#F7F2EC` | lectura, fichas, correos, espacios de respiro |
| Texto oscuro | Tinta | `#1B1716` | títulos y texto en fondo claro |
| Acento metal | Oro EDEN | `#C99A62` | símbolo, borde fino, CTA puntual, no párrafos |
| Colección cálida | Vino profundo | `#6F1F35` | Granate/Rubí, etiquetas y acentos controlados |
| Neutro | Cacao | `#5A4137` | UI secundaria, fondos fotográficos |
| Línea | Humo | `#D7C9BE` | divisores, estados deshabilitados |
| Error | Rojo claro | `#B84747` | validación/stock; nunca como color editorial |

**Proporción:** 65% Obsidiana/Marfil, 25% fotografía, 8% Cacao/Vino, 2% Oro. El oro es joya, no pintura de pared.

## Tipografía

| Uso | Fuente | Reglas |
|---|---|---|
| Marca, títulos y precios editoriales | `Cormorant Garamond` | semibold; aire amplio; no usar todo en mayúsculas en párrafos |
| Navegación, datos, checkout y administración | `Manrope` | 400–700; clara en móvil; números tabulares en precio/stock |
| Fallback | Georgia / system-ui | para carga rápida y email |

La mezcla funciona porque la serif tiene sensualidad silenciosa y la sans mantiene el comercio muy claro. Evitar script fonts, “glitter”, rosa chicle y efectos de lujo falsos.

## Logotipos y archivos entregados

| Archivo | Cuándo usarlo |
|---|---|
| `assets/EDEN_LOGO_SOURCE.png` | archivo fuente aportado; conservar sin editar |
| `brand/eden-wordmark-dark.svg` | header sobre marfil/blanco, documentos, favicon alterno |
| `brand/eden-wordmark-light.svg` | header/footer sobre Obsidiana o fotografía oscura |
| `brand/eden-avatar.svg` | Instagram, TikTok, WhatsApp, favicon/avatar |
| `brand/eden-mark.svg` | detalle pequeño, sello de empaque, separador, loading state |
| `brand/tokens.css` | variables listas para el proyecto web |

### Reglas rápidas

- Mantén una zona libre equivalente a la altura de la `E` alrededor del logotipo.
- Usa el avatar circular solo donde una plataforma exige un avatar. En la web, prefiere el lockup horizontal.
- No deformar, girar, poner sombras, degradados, contornos gruesos ni usar el símbolo como patrón repetido.
- No usemos el círculo negro grande del archivo original como logo de header: consume demasiado espacio y se ve más pesado que premium.
- Si el logo se superpone a una foto, ubícalo sobre zona oscura y sin textura; si no existe, agrega una capa Obsidiana al 45–70%.

## Dirección fotográfica

Las fotos disponibles son suficientes para salir con tres cápsulas visuales. Ya tienen una firma: luz ámbar, muro de ladrillo, contraste, piel cálida y negro/vino/marfil. La tienda debe amplificar eso, no neutralizarlo con plantillas genéricas.

### Jerarquía de uso

1. **Web de producto:** detalles textiles y looks completos; la persona puede aparecer, pero el foco del producto debe ser claro.
2. **Instagram orgánico:** editorial de moda adulta, encuadres elegantes, texto mínimo y contenido detrás de cámaras.
3. **Pauta Meta:** solamente biblioteca segura: prenda plana, textura, empaque, silueta con ropa exterior, manos, detalle de herrajes. No usar las fotos actuales de modelo para anuncios pagos.
4. **TikTok orgánico:** transición de look, empaque, cuidado, guía de tallas, proceso; evitar sexualización explícita o enfoque corporal íntimo.

### Tratamiento de foto

- Temperatura cálida, negros profundos con detalle, grano sutil máximo 4%.
- Piel real; no afinarla en exceso ni usar filtros plásticos.
- Una foto hero por cápsula, luego 2–4 fotos que respondan: ¿cómo es la tela?, ¿qué incluye?, ¿cómo se ajusta?, ¿qué talla usa la modelo?
- Deja en cada producto una foto de la prenda aislada o flat-lay. Es la pieza que más reduce dudas de compra y sirve para pauta.
- Para IA, cada prenda nueva debe primero tener una foto real aislada y medidas/colores exactos. Nunca inventar una prenda con IA que no exista en el inventario.

## Interfaz web: “Apple, pero íntima”

No significa copiar Apple. Significa: mucho espacio útil, jerarquía impecable, animaciones discretas y compra fácil.

| Zona | Decisión visual |
|---|---|
| Header | marfil, wordmark oscuro, navegación mínima: Tienda / Colecciones / Guía de talla / Ayuda / bolsa |
| Home | hero fotográfico oscuro con una sola frase + CTA; grilla de 3 cápsulas; “compra con calma” y guía de talla |
| Tarjeta producto | foto 4:5, nombre serif, color/talla/stock y precio sans; hover discreto, sin badges chillones |
| Ficha | galería vertical en escritorio / swipe en móvil; selector de variante grande; `Últimas unidades` solo si es verdad |
| Bolsa | edición inmediata de talla/cantidad; resumen transparente; no forzar cuenta de usuario |
| Checkout | fondo claro, pasos cortos, Wompi sale a checkout seguro, retorno de estado claro |
| Admin | funcional, sans, alto contraste; no replicar la estética editorial si afecta rapidez |

**Motion:** 180–240 ms, fade/slide suave, respetar `prefers-reduced-motion`. Nunca autoplay de video con sonido ni parallax pesado.

## Sistema para redes

| Pieza | Tamaño | Composición |
|---|---:|---|
| Reel / TikTok | 1080×1920 | zona segura de texto arriba/centro; producto o proceso, no texto pegado al borde |
| Post feed | 1080×1350 | foto editorial + cierre con palabra/CTA corto |
| Carrusel | 1080×1350 | 1 portada limpia, 2–6 prueba de producto/guía, último CTA |
| Story | 1080×1920 | una intención: encuesta, lanzamiento, link o prueba social |
| Pauta Meta | 1080×1350 y 1080×1080 | creativo fashion-safe, copy claro, sin cuerpo expuesto |

Plantillas a crear en Canva/Figma cuando exista el dominio: portada de cápsula, ficha de detalle, guía de tallas, aviso de restock, empaque y testimonial. Todas con Marfil/Obsidiana, serif solo en titular y Manrope en el resto.

## Tono de voz

**Sí:** “Hecha para elegirte.” · “Detalles que cambian el ritual.” · “Una cápsula, pocas unidades.” · “Encuentra tu ajuste.”

**No:** “provocativa”, “seduce a cualquiera”, “atreve-te”, “hot sale”, lenguaje clínico o promesas sobre el cuerpo.

La voz vende diseño, seguridad y ritual; nunca reduce a la clienta a una mirada ajena.

## Control antes de publicar cualquier pieza

- ¿La prenda, color, precio y talla realmente existen y tienen stock?
- ¿La foto respeta el consentimiento/model release y no expone datos personales?
- ¿El formato es editorial/educativo en orgánico o suficientemente fashion-safe para pauta?
- ¿El logo conserva contraste y zona libre?
- ¿El CTA lleva a una URL con UTMs o a WhatsApp con texto prellenado?

