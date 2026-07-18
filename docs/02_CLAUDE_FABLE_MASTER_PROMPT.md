# Prompt maestro — Claude Code + Fable

Pega este prompt **dentro del repo nuevo `eden-store`**, después de conectarlo a GitHub y crear el proyecto separado de Supabase/Vercel. No uses este prompt dentro de Atria, ICONIC OPS ni ningún repositorio existente.

```text
You are the implementation lead for a new, isolated Colombian lingerie e-commerce brand called EDEN. Your job is to ship a production-ready MVP that can start taking real orders quickly, without building unnecessary enterprise features.

WORKSPACE AND SCOPE
- Work only in the current repository: `eden-store`.
- This is a new private repository. Do not inspect, alter, copy from, or connect to any other repository/project.
- First read `AGENTS.md`, `README.md`, and any existing `.claude/*` instructions. If they conflict with this prompt, report the conflict and follow the stricter safety rule.
- Use the current stack unless the repo states otherwise: Next.js 16, React 19, TypeScript, Node 22+, pnpm, Tailwind CSS, Supabase PostgreSQL/Auth/Storage, Vercel.
- Mobile-first is non-negotiable. The primary buyer discovers EDEN from Instagram/TikTok on a phone.
- Use a branch named `feat/eden-mvp-store` if work is not already on an appropriate feature branch. Keep commits logical and do not deploy production or activate live payments.

BUSINESS OUTCOME
Build the complete EDEN MVP:
1. Premium public store with products, collections, variants, cart, guest checkout and order confirmation.
2. A protected administration area for one owner to manage products, variants, stock, orders, payment verification and shipments.
3. Inventory that cannot oversell when several buyers attempt the same last unit.
4. Wompi as the main payment flow in sandbox first, plus a manual Davivienda transfer fallback.
5. Clear integration seams for n8n, transactional email, Google Sheet import and later carrier automation.

PRODUCT AND BRAND CONTEXT
- EDEN is a curated, editorial lingerie label from Cali. It is not a discount marketplace and it must not use vulgar or explicit sexual language.
- Current capsule labels: Obsidiana (black), Granate (wine), Rubí (red), Marfil (white). Treat them as editable content, never hardcode them as irreversible product names.
- Visual language: Apple-like restraint applied to fashion: gallery-led, calm, premium, high contrast, elegant micro-interactions, generous whitespace but compact and usable on mobile.
- Palette: Ink #0D0B0B, Cocoa #211816, Ivory #F8F2EC, Gold #C99360, Wine #741C35, Dust #B7AAA1, Signal #B64252.
- Typography: Cormorant Garamond for editorial display; Manrope for UI/body. Use font fallbacks.
- Use the assets placed under `assets/` only as source material. Do not invent a color, garment construction, stock level, price, size, review or delivery claim. The inventory import will supply truth.
- Preserve the supplied EDEN logo as the source identity. Use the provided vector lockups under `brand/` when available.

NON-NEGOTIABLE PRODUCT RULES
1. Google Drive/Google Sheets is an import/staging channel, NOT the public store's live source of truth. Supabase `product_variants` is the sole stock authority after go-live.
2. Customer checkout is guest checkout. Do not require customers to create accounts.
3. Admin access is the only user-auth flow: Supabase Magic Link with an allow-list environment variable `ADMIN_EMAILS`. There is no public sign-up route.
4. Do not expose precise warehouse/home address anywhere. The shipping copy says only “Envíos desde Cali”. There is no home pickup option.
5. Do not expose service-role keys, Wompi private keys, transfer account data or webhook secrets in client code, logs, Git, CSV exports or documentation.
6. Card data must never hit our server. Use Wompi hosted checkout/WebCheckout.
7. No production live key, production payment activation, database destruction, force push or broad permissions without explicit owner confirmation.

INFORMATION ARCHITECTURE
Public routes:
- `/` editorial home: hero, featured capsule, promise strip, product grid, size-guide CTA, shipping/policy teaser, social proof area that is empty-state safe.
- `/tienda` catalogue with collection, size, color and availability filters.
- `/producto/[slug]` gallery, live variant selector, price in COP, details, care, size guide, “últimas unidades” only when it is factually true, add-to-cart.
- `/carrito` persistent cart.
- `/checkout` guest checkout: customer contact, shipping address, delivery option, order summary, Wompi / manual transfer selection.
- `/orden/[publicToken]` safe public status page without exposing private order data.
- `/guia-de-tallas`, `/envios`, `/cambios-y-devoluciones`, `/terminos`, `/privacidad`, `/contacto`.

Protected admin routes:
- `/admin` operations dashboard.
- `/admin/productos`, `/admin/inventario`, `/admin/pedidos`, `/admin/pagos-manuales`, `/admin/despachos`, `/admin/importar`.
- Admin actions must be server-side and auditable. No broad public Supabase writes.

DATABASE DESIGN
Create versioned Supabase migrations, seed only clearly labeled demo data, and a human-readable schema document. Implement at minimum:
- `products`: id, slug, title, subtitle, description, collection, status (DRAFT/ACTIVE/ARCHIVED), featured, size_guide_key, care, seo fields, created_at, updated_at.
- `product_images`: id, product_id, storage_path, alt_text, sort_order, is_primary.
- `product_variants`: id, product_id, sku UNIQUE, color, size, price_cop integer, compare_at_price_cop nullable, cost_cop nullable/admin-only, stock_on_hand integer >= 0, stock_reserved integer >= 0, low_stock_threshold integer, active boolean.
- `orders`: id UUID, order_number UNIQUE human-readable, public_token UNIQUE, email, phone, shipping JSONB, delivery_method, shipping_amount_cop, subtotal_cop, discount_cop, total_cop, currency COP, status, payment_method, payment_reference UNIQUE nullable, payment_provider, expires_at, paid_at, shipped_at, carrier, tracking_number, notes_admin.
- `order_items`: snapshot title/SKU/color/size/unit price/quantity at order time.
- `inventory_movements`: variant_id, order_id nullable, movement type (IN/ADJUST/RESERVE/RELEASE/SOLD/RETURN), quantity, reason, actor, created_at.
- `payment_events`: provider, provider_event_id UNIQUE, order_id, verified_status, received_at, payload JSONB with only necessary safe fields.
- `automation_events`: event_type, entity_id, payload JSONB, processed_at, created_at.

Implement RLS with this posture:
- Public: SELECT only active products/images and active variants with availability fields needed to buy. Never public-read customer orders, costs, inventory movements, payment events or admin notes.
- Admin: allowed only through authenticated allow-listed user checks or trusted server functions.
- Sensitive mutations go through server actions/API routes or SECURITY DEFINER RPCs with strict validation.

INVENTORY AND ORDER INTEGRITY
- Implement SQL/RPC functions that atomically reserve every cart variant. Use row locking and fail the full reservation if ANY item lacks stock.
- A reservation increments `stock_reserved`; it does not decrement `stock_on_hand` yet.
- On successful verified payment: transition the order exactly once to PAID, convert reservation to sale (`stock_reserved -= quantity`, `stock_on_hand -= quantity`) and create `SOLD` movements.
- On payment failure/cancellation/expiry: release only existing reservations exactly once and create `RELEASE` movements.
- Add a protected internal endpoint or function to release expired pending orders. It must be idempotent and callable later by n8n on a schedule.
- Reject direct price, total, stock and SKU values supplied by the browser. Recalculate from database values server-side.
- Add tests for last-unit race/reservation, duplicate Wompi webhook, manual-transfer expiry and cart price tampering.

PAYMENT IMPLEMENTATION
Primary payment: Wompi.
- Build `POST /api/checkout/wompi` that revalidates the server-side cart, creates a PENDING_PAYMENT order + reservation, then creates/returns a hosted Wompi checkout configuration/preference in sandbox.
- Build `POST /api/webhooks/wompi` that verifies the official webhook/event integrity according to Wompi docs before trusting it. Make it idempotent using provider event/reference records. On APPROVED, call the atomic payment confirmation function, then write an `ORDER_PAID` automation event. On failed/void/expired, release the reservation.
- Do not mark an order paid based on a browser return URL. The return URL only displays status; the webhook is authoritative.
- Keep all Wompi private credentials server-only. Add precise placeholders to `.env.example`; never populate values.

Manual transfer fallback:
- Include a checkout selection called `Transferencia Davivienda`.
- Create an order with `AWAITING_MANUAL_TRANSFER`, 45-minute expiry, calculated total and reservation.
- Render account instructions from server-side environment variables only. The UI must never claim payment is approved.
- Admin can mark it `PAID_MANUALLY` only after verifying bank movement. This invokes the same stock-confirmation transaction used by Wompi.

SHIPPING
- Create configurable shipping settings/data: standard Cali, national flat/tiered, free-shipping threshold optional, and express-Cali request. Do not guess actual prices; keep owner-editable defaults / env config.
- Do not create carrier API integration in v1. In admin, owner enters carrier and tracking number; saving it transitions PAID/PACKING to SHIPPED and emits `ORDER_SHIPPED`.
- Copy: shipping origin is Cali; no public home pickup or owner address.

ADMIN EXPERIENCE
- Dashboard counters for orders by status, revenue paid only, products low in stock, and work queue (pay/manual review/packing/shipping).
- Product editor supports photos from Supabase Storage, variants and publish status.
- Inventory table offers search, filters, safe adjustment with reason, history, and CSV import preview.
- CSV import validates headers, SKU uniqueness, non-negative integer stock, price in COP and valid enum values. Present errors before any mutation; import is all-or-nothing.
- Orders screen never allows arbitrary status jumps that bypass stock/payment logic.

AUTOMATION CONTRACTS (DO NOT BUILD N8N FLOWS IN THIS REPO)
Expose documented, authenticated event/output seams:
- `ORDER_PAID`, `ORDER_PAYMENT_EXPIRED`, `LOW_STOCK`, `ORDER_SHIPPED`, `ORDER_MANUAL_PAYMENT_PENDING`.
- A signed outbound webhook or a pollable `automation_events` table/endpoint is acceptable. Document payload shape and retry/idempotency logic.
- Google Sheet import will be started manually or through n8n. It must write to a server-only import endpoint; never grant Google Sheet broad direct DB access.

EMAIL AND SUPPORT
- Implement an email adapter abstraction. Provide a Resend implementation controlled by env variables and a no-op development adapter.
- Events: receipt after PAID, manual transfer instructions, order shipped/tracking, order canceled/expired, low-stock owner notice.
- Use IONOS support address only as display/reply-to config. Do not attempt email login, SMTP testing or password handling.

ANALYTICS AND SEO
- Add GA4 and Meta Pixel only when public IDs exist as env variables; do not block launch without them.
- Emit ViewContent, AddToCart, InitiateCheckout and Purchase (only once on verified payment) with safe parameters.
- Implement basic title/description/Open Graph per product, sitemap and robots.
- Keep cookie consent short and functional; do not install an expensive CMP.

DESIGN AND CONTENT SAFETY
- Use fashion editorial imagery that is supplied, not explicit sexual content. No graphic nudity, sexual acts, fetish copy, adult product language or depiction of anyone who could be under 18.
- Do not manufacture fake reviews, star ratings, “X sold today”, fake stock scarcity, free-shipping claims, brand partnerships, lead times or product certifications.
- Make all layout states real: empty collection, product sold out, variant unavailable, import error, checkout failure, manual payment pending and admin unauthorised.

QUALITY BAR / DONE WHEN
- `pnpm lint`, typecheck and tests pass.
- The store works at 375px, 768px and desktop without horizontal scroll.
- A sandbox Wompi test demonstrates: cart → reservation → pending → verified webhook → one stock decrement → order receipt.
- Expired transfer/pending order releases stock once.
- A customer cannot query or modify orders/stock through the browser API.
- Admin can import variants, alter stock with an audit trail, publish a product, enter a tracking number and see a safe order queue.
- `.env.example`, migration instructions, launch checklist, architecture note and n8n event contract exist.
- Build a clean README with exact local development and sandbox-test steps. Do not leave a generic “TODO” where a concrete decision was already given above.

WORKING STYLE
1. Inspect the repo and produce a short implementation plan in `docs/IMPLEMENTATION_PLAN.md` before coding.
2. Then implement in small coherent increments. Do not pause for non-material design questions: use the defaults in this prompt.
3. Prefer boring reliable primitives to extra services. Do not introduce Shopify, Stripe, Airtable, a headless CMS, an ORM or a new UI kit unless the repo already requires it.
4. If a needed credential is missing, create the integration seam, a typed config validation, a test/mock path and document the exact owner action; do not fake the integration.
5. At completion report: changed files, migration order, tests run, remaining owner-only setup, and any risk that prevents production activation.
```

## Qué hace cada IA en este proyecto

| Herramienta | Función concreta | No debe hacer |
|---|---|---|
| **Fable** | Construir/iterar la interfaz visual: home, catálogo, admin, responsive states y componentes | Inventar backend, romper migraciones o operar pagos reales |
| **Claude Code** | Convertir este prompt en plan, mapa de archivos y revisión de implementación | Ser dueño de cuentas/secretos o desplegar producción sin verificación |
| **Codex** | Implementar, revisar, probar, hacer commits y mantener el repo coherente | Recibir contraseñas o mezclar EDEN con otros repositorios |
| **n8n** | Ejecutar rutinas: importación, alertas, correos, liberar reservas | Decidir un pago, mutar stock sin contrato seguro o desplegar código |
| **Antigravity** | Ordenar y catalogar fotos/archivos locales antes de subirlos | Ser la fuente pública de imágenes o de stock |

## Prompt corto para Codex después de que Fable termine

```text
Open the current `eden-store` repository and read AGENTS.md, README.md, docs/IMPLEMENTATION_PLAN.md and docs/EDEN_REQUIREMENTS.md. Audit the Fable-generated UI against the EDEN MVP requirements. Implement or repair the missing domain logic, Supabase migrations/RLS, atomic reservation flow, sandbox Wompi checkout/webhook verification, protected admin flows, tests and environment documentation. Preserve the approved visual direction. Do not deploy production, activate live payments, expose secrets, or modify another repository. Finish with `pnpm lint`, typecheck and focused tests; report exact owner-only configuration steps.
```

