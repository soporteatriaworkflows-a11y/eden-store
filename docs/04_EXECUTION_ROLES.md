# EDEN — Quién hace qué y cómo avanzamos sin retrocesos

## Principio operativo

Cada herramienta tiene un trabajo definido. No se le entrega acceso total a nadie y no se mezclan cambios visuales, base de datos y producción sin una verificación. Eso no ralentiza: evita una tienda bonita que rompe inventario o cobra mal.

| Responsable | Hace | No hace |
|---|---|---|
| Tú | inventario físico, precios finales, aprobación estética, cuentas de pago, confirmar transferencias, empacar y despachar | copiar claves en chats o aprobar una compra sin verificarla |
| Fable | primera pasada de UI, componentes y diseño de pantalla dentro del repo EDEN | tocar producción, credenciales, pagos reales o datos de clientes |
| Claude | interpreta el prompt maestro, planifica cambios, revisa UX/copy y ayuda a depurar | recibir passwords, private keys, tokens Wompi, cookies o acceso bancario |
| Codex | convierte el plan en código mantenible, migraciones, pruebas, integración de Wompi/n8n, control de calidad y documentación | inventar inventario, publicar con credenciales expuestas o alterar otro repositorio |
| n8n | sincronización controlada, alertas, correos, reservas vencidas y resumen diario | decidir pagos, modificar precios o aprobar transferencias |
| Supabase | datos, stock transaccional, Storage y administración | ser alimentado manualmente desde varias hojas a la vez |

## Acceso correcto, no “acceso completo”

El proyecto puede tener un repositorio privado compartido con Claude/Fable/Codex si lo decides, pero los secretos viven **solo** en Vercel, Supabase, Wompi, Resend e n8n.

| Sistema | Acceso recomendado |
|---|---|
| GitHub `eden-store` | colaboradores por proyecto, permisos de escritura solo mientras construimos |
| Vercel | proyecto EDEN; variables en dashboard; revisión de deployment antes de producción |
| Supabase | proyecto EDEN separado; service role solo en variables de servidor/n8n y nunca en navegador |
| Wompi | tú completas activación y pega claves directamente en Vercel/n8n; Claude/Codex reciben solo nombres de variables |
| Davivienda | solo tú; no hay API ni credenciales en la tienda |
| IONOS | buzón de soporte para atención; SMTP/IMAP solo dentro de n8n si hace falta |
| Google Drive | carpeta EDEN compartida para hoja/medios; integración de n8n con cuenta/Service Account de alcance limitado |

## Cadencia real de construcción

### Fase A — Hoy / esta noche: información que solo tú tienes

1. Cuenta cada prenda y llena el CSV de inventario, incluyendo SKU, talla, color, precio y costo.
2. Elige qué piezas existen para abrir: es mejor lanzar 8–20 variantes impecables que 60 incompletas.
3. Fotografía en fondo limpio las piezas que no tienen foto clara, etiqueta y detalle de tela/herraje.
4. Confirma los datos comerciales que deben ir en políticas: nombre/razón social, NIT/CC si aplica, WhatsApp, correo, ciudad y días reales de despacho.

### Fase B — Mañana: cuentas y cimientos

1. Crea el dominio a tu nombre y el repo privado `eden-store`.
2. Crea proyectos nuevos, aislados, de Supabase y Vercel.
3. Crea `soporte@tudominio` en IONOS; conserva el correo en IONOS, y usa Resend solo para los correos salientes transaccionales.
4. Activa Wompi sandbox. No se habilita producción hasta ejecutar la prueba de compra completa.
5. Crea una carpeta Drive `EDEN / 01 Inventario / 02 Producto / 03 Social / 04 Operación`.

### Fase C — Construcción en paralelo controlada

1. Pega `02_CLAUDE_FABLE_MASTER_PROMPT.md` en Claude/Fable y genera la primera UI en el repo EDEN.
2. Codex toma el repositorio, revisa que sea móvil primero, agrega base de datos, flujos de pago, RLS, webhooks y pruebas.
3. Tú apruebas una sola dirección visual con las fotos reales; no se hacen cambios de marca por capricho luego de esa aprobación.
4. Se carga el inventario real en staging y se prueba con una orden que falle, una que expire y una aprobada.

### Fase D — Salida pequeña, pero real

1. Conecta Wompi producción, dominio y correo.
2. Publica 8–12 productos/variantes reales, políticas y guía de talla.
3. Realiza una compra de prueba de bajo valor y prueba un despacho real desde Servientrega.
4. Abre Instagram/TikTok, publica la primera cápsula y activa pauta Meta solo con la biblioteca fashion-safe.

## Definition of done: una entrega no está “lista” hasta que

- El producto agotado no se puede añadir al carrito.
- Dos clientes no pueden comprar la última unidad a la vez.
- Un pago Wompi `APPROVED` mueve una orden a `PAID` una sola vez.
- Una transferencia manual jamás se marca pagada por adjuntar un comprobante.
- Una reserva vencida libera stock automáticamente.
- El administrador puede empacar, marcar despacho y copiar el tracking sin tocar SQL.
- El correo de confirmación no muestra la dirección personal de despacho.
- La tienda funciona con teclado, móvil y conexión lenta razonable.

## Prompt corto para que Codex audite la salida de Fable

```text
Actúa como ingeniero principal de EDEN. Revisa este repositorio aislado sin tocar otros proyectos.

Objetivo: lanzar una tienda colombiana de lencería con Next.js, Supabase y Wompi. Conserva la UI aprobada de Fable, pero corrige lo necesario para producción: TypeScript estricto, responsive real, accesibilidad, RLS, migraciones idempotentes, inventario por variante y reserva atómica, manejo de webhook Wompi idempotente/verificado, transferencias Davivienda solo manuales desde admin, estados de pedido y pruebas.

Nunca incluyas secretos ni los solicites en archivos. Enumera variables de entorno requeridas, crea .env.example sin valores y detén cualquier despliegue real hasta que exista una lista de verificación verde. Devuelve cambios concretos, pruebas ejecutadas, riesgos pendientes y pasos exactos para que el dueño configure dashboards.
```

