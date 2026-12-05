# Backlog — ASC IT GROUP

> **Propósito:** registro vivo de todo el trabajo planificado, en progreso y completado del proyecto.
> Cada sesión de trabajo debe abrir este archivo, actualizar el estado de las tareas trabajadas y cerrar con un commit siguiendo el flujo Git descrito en §Flujo de trabajo.
>
> **Responsable de mantenimiento:** actualizar este archivo al inicio y al final de cada sesión.

---

## Flujo de trabajo (SDLC por sesión)

```
main (protegida)
  └── feature/<area>/<descripcion-corta>   ← rama de trabajo
        ├── commits atómicos (convención abajo)
        └── PR → revisión → merge squash → main
```

### Convención de commits (Conventional Commits)

```
<tipo>(<alcance>): <descripción en imperativo, ≤72 chars>

[cuerpo opcional — explica el POR QUÉ, no el qué]
[footer: Closes #N, BREAKING CHANGE, Co-Authored-By…]
```

| Tipo | Cuándo usarlo |
|------|---------------|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de bug |
| `security` | Remediación de vulnerabilidad |
| `chore` | Limpieza, residuos, dependencias |
| `docs` | Solo documentación |
| `refactor` | Restructuración sin cambio de comportamiento |
| `test` | Adición o corrección de tests |
| `ci` | Cambios en pipelines CI/CD |

### Checklist de cierre de sesión

- [ ] Cambios en `backlog.md` reflejan el estado real
- [ ] `pnpm lint && pnpm build` pasan sin errores (`cd frontend`)
- [ ] Commits atómicos con mensajes convencionales
- [ ] PR abierto contra `main` con descripción de cambios y checklist
- [ ] Rama mergeada solo tras revisión (o auto-aprobación consciente)
- [ ] `main` local sincronizado (`git pull origin main`)

---

## Estado actual del proyecto

| Módulo | Estado |
|--------|--------|
| Frontend Next.js 16 (Cloudflare Pages) | ✅ Productivo |
| Sanity Studio | ✅ Productivo |
| Sanity CMS — titularidad | ✅ Migrado a cuenta corporativa (2026-06-24) |
| old-react-app | ✅ Eliminado (sesión 2026-06-03) |
| Seguridad web | ✅ Remediado — PR `security/remediacion` pendiente merge |

---

## Épica S-01 — Remediación de seguridad (Auditoría OWASP 2026-06-01)

**Origen:** auditoría de seguridad completa realizada el 2026-06-01 con metodología OWASP Top 10.
**Rama de trabajo:** `security/remediacion`
**Objetivo:** cerrar todas las vulnerabilidades encontradas y eliminar código residual.

### Resumen de vulnerabilidades

| ID | Hallazgo | Severidad | OWASP | Archivo(s) |
|----|----------|-----------|-------|------------|
| S-01-V1 | Token de escritura Sanity hardcodeado en historial git | 🔴 CRÍTICA | A02/A05 | `update-services.js:9` |
| S-01-V2 | XSS almacenado: protocolo `javascript:` en enlaces del CMS | 🟠 MEDIA | A03 | `PortableTextRenderer.tsx:54-66` |
| S-01-V3 | Sin cabeceras de seguridad HTTP (CSP, X-Frame-Options, HSTS…) | 🟠 MEDIA | A05 | (falta `frontend/public/_headers`) |
| S-01-V4 | Web3Forms access key hardcodeada en código y config commiteada | 🟡 BAJA-MEDIA | A05 | `Contact.tsx:64`, `wrangler.jsonc:8` |
| S-01-V5 | Logging de PII (nombre, email, mensaje) en consola del cliente | 🟡 BAJA | A09 | `Contact.tsx:65-66,83` |
| S-01-V6 | Locale sin validación runtime (path traversal mínimo) | 🔵 INFO | A05 | `LanguageContext.tsx:26` |

### Tareas de la Épica S-01

#### FASE 0 — Contención inmediata (👤 Manual — sin código)

- [x] **S-01-T01** · Rotar token de Sanity comprometido ✅ 2026-06-03
  - No había tokens activos en el panel (el comprometido ya no existía)
  - Creado token nuevo `frontend-prod-read` con permisos Viewer
  - Guardado en GitHub Secrets (`SANITY_API_TOKEN`) y `frontend/.env.local`

- [x] **S-01-T02** · Revisar tokens desconocidos en Sanity ✅ 2026-06-03
  - Panel sin tokens previos — nada que revocar

#### FASE 1 — Eliminar secretos del código (🤖 Claude)

- [x] **S-01-T03** · Eliminar `update-services.js` de la raíz ✅ 2026-06-03
- [x] **S-01-T04** · Quitar fallback literal de Web3Forms key en `Contact.tsx` ✅ 2026-06-03
- [x] **S-01-T05** · Mover `NEXT_PUBLIC_WEB3FORMS_KEY` fuera de `wrangler.jsonc` ✅ 2026-06-03
  - ⚠️ Pendiente: configurarla en el panel de Cloudflare Pages como variable de entorno

#### FASE 2 — Hardening XSS y cabeceras HTTP (🤖 Claude)

- [x] **S-01-T06** · Validar esquema de URLs en `PortableTextRenderer.tsx` ✅ 2026-06-03
- [x] **S-01-T07** · Crear `frontend/public/_headers` con cabeceras de seguridad ✅ 2026-06-03
  - ⚠️ Pendiente: verificar con securityheaders.com tras deploy

#### FASE 3 — Higiene de datos (🤖 Claude)

- [x] **S-01-T08** · Eliminar `console.log` con PII en `Contact.tsx` ✅ 2026-06-03
- [x] **S-01-T09** · Validar `locale` en runtime en `LanguageContext.tsx` ✅ 2026-06-03

#### FASE 4 — Eliminación de residuos (🤖 Claude)

- [x] **S-01-T10** · Eliminar directorio `old-react-app/` completo ✅ 2026-06-03
- [x] **S-01-T11** · Eliminar assets huérfanos en `public/` raíz ✅ 2026-06-03

#### FASE 5 — Verificación y cierre (🤝 Conjunto)

- [x] **S-01-T12** · `pnpm build` exitoso en `frontend/` ✅ 2026-06-03
- [x] **S-01-T13** · Smoke test en producción tras deploy ✅ 2026-06-10
  - Home, servicios, about, case-studies: OK. Blog sin posts (esperado, CMS vacío). Headers de seguridad confirmados activos.
- [x] **S-01-T14** · PR `security/remediacion → main` ✅ 2026-06-03
- [~] **S-01-T15** · Purgar token comprometido del historial git con `git filter-repo`
  - Token ya inactivo; repo privado. **No prioritario** — aplazar hasta que el repo sea público o auditoría formal.

---

## Épica F-01 — Fix formulario de contacto Web3Forms (2026-06-10)

**Origen:** error en producción `"Form must include a form_id or access_key field"` reportado en sesión 2026-06-10.
**Rama de trabajo:** `fix/contact-form-web3forms-key`
**Causa raíz:** `NEXT_PUBLIC_WEB3FORMS_KEY` es una variable que Next.js hornea en el bundle en tiempo de build. Al eliminar el fallback hardcodeado (S-01-T04) y mover la key fuera de `wrangler.jsonc` (S-01-T05), el archivo `frontend/.env.local` nunca fue creado, por lo que los builds posteriores compilaban `access_key: undefined`.

### Tareas

- [x] **F-01-T01** · Crear `frontend/.env.local` con `NEXT_PUBLIC_WEB3FORMS_KEY` y variables Sanity ✅ 2026-06-10
- [x] **F-01-T02** · `pnpm build` exitoso — key horneada en bundle JS ✅ 2026-06-10
- [x] **F-01-T03** · Deploy a producción (`asc-it-group.administrator-794.workers.dev`) ✅ 2026-06-10

---

## Épicas futuras (backlog)

| ID | Épica | Prioridad | Sesión estimada |
|----|-------|-----------|-----------------|
| D-01 | Migración DNS: `ascitgroup.com` → Cloudflare Worker | 🔴 Alta | Semana 2026-06-10 |
| M-01 | Botones y enlaces no funcionan en móvil (Hero, CTA, WhatsApp) | ✅ Cerrado | Validado 2026-06-24 — botones funcionan correctamente en móvil |
| CI-01 | CI/CD automático: Sanity webhook → GitHub Actions → Cloudflare Workers | ✅ Configurado 2026-06-24 |
| SEO-01 | SEO completo para posicionamiento Colombia/LatAm | ✅ Cerrado 2026-06-24 |
| B-01 | Blog con Sanity Studio (habilitación + fix visualización) | ✅ Cerrado 2026-07-05 |
| UI-02 | Mejoras de diseño y profesionalismo (pendiente definir alcance) | 🟡 Media | Por definir |
| SEO-02 | Fix hreflang rotos: alternates `/en/*` apuntan a 404 | 🔴 Alta | 2026-07-05 |
| B-02 | Blog a build time: eliminar fetch en navegador (CORS/SEO) | 🟠 Media-Alta | Por definir |
| H-01 | Higiene: deps muertas, Vercel Analytics 404, console.logs, workers_dev | 🟡 Media | Por definir |

---

## Épica D-01 — Migración DNS ascitgroup.com (pendiente)

**Objetivo:** reemplazar WordPress por el nuevo sitio Next.js en el dominio de producción real.
**Registrador confirmado:** WordPress.com (los nameservers se cambian en Upgrades → Domains).
**Método de conexión:** Custom Domains desde el panel de Cloudflare. Dominio canónico: `ascitgroup.com` (apex); `www` redirige al apex (el código ya canoniza a apex en `src/lib/seo.ts`).

### Contexto importante
- `ascitgroup.com` apunta actualmente a hosting WordPress — se va a reemplazar completamente
- El dominio tiene **Google Workspace** configurado (MX + SPF + DKIM) — no debe romperse
- Cloudflare importa registros DNS automáticamente al agregar la zona — los de correo se preservan
- Contenido WordPress existente: no interesa migrar

### Tareas

- [x] **D-01-T01** · Identificar panel/registrador del dominio → **WordPress.com** ✅ (2026-06-22)
- [x] **D-01-T02** · Agregar `ascitgroup.com` como zona en Cloudflare (plan Free) ✅ — NS asignados: `rosa.ns.cloudflare.com` / `ryan.ns.cloudflare.com`
- [x] **D-01-T03** · Verificar MX + SPF + DKIM + site-verification en los NS de Cloudflare ✅ — correo intacto; A/www/wildcard de WordPress eliminados
- [x] **D-01-T04** · Cambiar nameservers en WordPress.com a los de Cloudflare ✅ (2026-06-23) — NS activos: `rosa.ns.cloudflare.com` / `ryan.ns.cloudflare.com`
- [x] **D-01-T05** · Conectar Custom Domains al Worker vía `wrangler.jsonc` (apex + www) ✅ — desplegado; activan al propagar los NS
- [x] **D-01-T06** · Smoke test: `https://ascitgroup.com` + `www` + correo funcionando ✅ 2026-06-24
  - Ambos dominios resuelven al nuevo sitio Next.js en Cloudflare Workers. **Épica D-01 CUTOVER COMPLETO ✅**
- [~] **D-01-T07** · Cancelar hosting WordPress ⚠️ BLOQUEADO — dominio comprado en WordPress.com
  - Riesgo: el dominio `ascitgroup.com` y el hosting pueden estar en el mismo plan; cancelar el plan podría perder el dominio
  - **Antes de cancelar:** verificar en WordPress.com → Upgrades → Domains si el dominio tiene renovación anual independiente del hosting
  - Si están separados: cancelar solo el hosting sin riesgo
  - Si están atados: transferir el dominio primero a otro registrador (Cloudflare Registrar o Namecheap) antes de cancelar
- [ ] **D-01-T08** · Endurecimiento post-cutover: quitar `workers_dev` de `wrangler.jsonc` + redirect 301 `www`→apex (opcional)

---

## Épica CM-01 — Migración Sanity CMS a cuenta corporativa ✅ CERRADA

**Objetivo:** transferir la titularidad de los proyectos Sanity de la cuenta personal `willygiraldo041@gmail.com` a la organización corporativa `administrator@ascitgroup.com` (org ID `oWdA0nmBT`).
**Fecha:** 2026-06-24
**Resultado:** cero cambios en código ni variables de entorno — Project ID `4z0gk085` se mantuvo intacto.

### Tareas

- [x] **CM-01-T01** · Auditar Project IDs en código — identificar que el sitio usa `4z0gk085`, no `v7irj844` ✅ 2026-06-24
- [x] **CM-01-T02** · Transferir proyecto `v7irj844` (ASC-IT-GROUP SAS) a org `oWdA0nmBT` ✅ 2026-06-24
  - Realizado manualmente desde `manage.sanity.io` por el usuario
- [x] **CM-01-T03** · Transferir proyecto `4z0gk085` (proyecto activo del código) a org `oWdA0nmBT` ✅ 2026-06-24
  - Realizado manualmente desde `manage.sanity.io` por el usuario
- [x] **CM-01-T04** · Verificar build post-migración — `pnpm build` en `frontend/` ✅ 2026-06-24
  - 38 páginas generadas sin errores; conexión a Sanity dataset `production` confirmada
- [x] **CM-01-T05** · Generar nuevo token de API en panel corporativo y actualizar `SANITY_API_TOKEN` en `.env.local` ✅ 2026-06-24
  - Token generado desde `administrator@ascitgroup.com` en proyecto `4z0gk085`; rotado por exposición en chat y actualizado

---

## Épica B-01 — Blog con Sanity Studio ✅ CERRADA

**Objetivo:** habilitar el blog del sitio con contenido gestionado desde Sanity Studio y dejarlo visible en producción.
**Fecha de cierre:** 2026-07-05
**Causa raíz del bug de "No hay posts":** NO era el código. `BlogPageClient.tsx` obtiene los posts en el navegador en runtime (`client.fetch`), y el dominio de producción `https://www.ascitgroup.com` no estaba en los **CORS Origins** del proyecto Sanity `4z0gk085`. El navegador bloqueaba el `fetch` y el `.catch(() => [])` lo dejaba en 0 posts. El fix de la query (`1f8424e`) y el deploy siempre estuvieron correctos.

### Tareas

- [x] **B-01-T01** · Habilitar blog: estructura, queries GROQ y SEO (commit `7473993`) ✅ 2026-07-05
- [x] **B-01-T02** · Filtro de idioma tolerante a posts sin campo `language` (commit `1f8424e`) ✅ 2026-07-05
- [x] **B-01-T03** · Diagnóstico: deploy `1f8424e` verificado exitoso (GitHub API); datos publicados y query correcta contra Sanity en vivo; confirmado bloqueo CORS en consola del navegador (`origin https://www.ascitgroup.com` sin `Access-Control-Allow-Origin`) ✅ 2026-07-05
- [x] **B-01-T04** · Agregar `https://www.ascitgroup.com` y `https://ascitgroup.com` a CORS Origins de Sanity (`4z0gk085`) con **Allow credentials OFF** — realizado por el usuario en `manage.sanity.io`. Blog muestra los 2 posts, sin redeploy ✅ 2026-07-05

### Cabos sueltos detectados en consola (no bloquean el blog — pendientes)

- [ ] **B-01-T05** · Vercel Web Analytics da 404 (`/_vercel/insights/script.js`) — el sitio corre en Cloudflare, no en Vercel. Quitar `<Analytics/>` de Vercel o migrar a Cloudflare Web Analytics
- [ ] **B-01-T06** · CSP bloquea el beacon de Cloudflare Insights (`static.cloudflareinsights.com`) — añadir ese dominio a `script-src` en `frontend/public/_headers` si se quieren las métricas

---

## Épica SEO-02 — Fix hreflang rotos (alternates `/en/*` → 404) ✅ CERRADA

**Origen:** análisis del aplicativo 2026-07-05. El sitemap y los metadata declaran versiones en inglés (`https://ascitgroup.com/en`, `/en/blog`, `/en/services/*`…) vía hreflang, pero esas rutas **no existen**: no hay `app/en/`, no hay segmento `[locale]` y el export estático no admite middleware. Verificado en producción: `/en` y `/en/blog` devuelven 404.
**Impacto:** Search Console reporta errores de hreflang; señales de idioma rotas socavan el trabajo de SEO-01.
**Decisión:** quitar los alternates EN (sitemap + metadata) hasta que existan rutas `/en/*` reales. Generar las páginas EN estáticas queda como alcance futuro (candidato a épica propia si se prioriza el mercado anglo).
**Rama de trabajo:** `fix/seo-hreflang-en-404` → merge a `main` (`0b53eb6`, 2026-12-05)

### Tareas

- [x] **SEO-02-T01** · Quitar bloques `xhtml:link` hreflang del `frontend/public/sitemap.xml`
- [x] **SEO-02-T02** · Quitar `alternates.languages` con `/en/*` de `frontend/src/lib/seo/metadata.ts` (default + `generateServiceMetadata` + `generateBlogMetadata`)
- [x] **SEO-02-T03** · Quitar bloques `languages` en páginas: `app/page.tsx`, `app/about/page.tsx`, `app/blog/page.tsx`; también se retiró el campo `languages` de `SEOConfig` en `types/seo.ts`
- [x] **SEO-02-T04** · `pnpm build` OK (export estático completo)
- [ ] **SEO-02-T05** · Deploy automático disparado por push a `main`. **Pendiente del usuario:** reenviar `sitemap.xml` actualizado en Google Search Console y solicitar re-indexación

### Próximos pasos SEO (seguimiento tras este cierre)

1. **Google Search Console** — reenviar sitemap y pedir re-indexación; confirmar que desaparecen los errores de hreflang en el informe de cobertura (días/semanas).
2. **Páginas EN reales** — si se prioriza el mercado anglo, crear rutas `/en/*` estáticas y reintroducir los alternates hreflang (candidato a épica propia).
3. Ver también **B-02** (blog a build time, impacto directo en indexación de posts) y **H-01-T02/T03** (Analytics/CSP).

---

## Épica B-02 — Blog a build time (pendiente)

**Origen:** análisis del aplicativo 2026-07-05. `BlogPageClient.tsx` y `BlogPostClient.tsx` hacen `client.fetch` en el navegador (`useEffect`): el HTML estático del blog no contiene los posts (un crawler ve "cargando…"), y la dependencia de CORS ya causó el bug de B-01.
**Objetivo:** alinear el blog con el patrón del resto del sitio — fetch en el server component en build time → props al client component. El webhook CI-01 cubre los rebuilds al publicar posts nuevos.

### Tareas (borrador)

- [ ] **B-02-T01** · `app/blog/page.tsx`: fetch de posts (ES y EN) en build time, pasar como props a `BlogPageClient`
- [ ] **B-02-T02** · `app/blog/[slug]/page.tsx`: fetch del post completo en build time, pasar como props a `BlogPostClient`
- [ ] **B-02-T03** · Verificar que el HTML exportado en `out/` contiene el contenido de los posts
- [ ] **B-02-T04** · Confirmar que el webhook CI-01 dispara rebuild al publicar (cerrar pendiente de la sesión 2026-06-24: URL `workflow_dispatch` + body `{"ref":"main"}`)

---

## Épica H-01 — Higiene de dependencias y residuos (pendiente)

**Origen:** análisis del aplicativo 2026-07-05.

### Tareas (borrador)

- [ ] **H-01-T01** · Eliminar dependencias sin uso en `frontend/src`: `resend`, `react-google-recaptcha-v3`, `next-seo`, `@tsparticles/react`, `@tsparticles/slim`, `@studio-freight/lenis`, `@opennextjs/cloudflare`
- [ ] **H-01-T02** · Resolver B-01-T05: quitar `<Analytics/>` de Vercel en `app/layout.tsx` (404 en producción) o migrar a Cloudflare Web Analytics
- [ ] **H-01-T03** · Resolver B-01-T06: añadir `static.cloudflareinsights.com` a `script-src` en `_headers` si se adopta Cloudflare Analytics
- [ ] **H-01-T04** · Eliminar los 14 `console.log` residuales en `frontend/src` (incluye logs de posts en `BlogPageClient.tsx`)
- [ ] **H-01-T05** · D-01-T08: quitar `workers_dev: true` de `wrangler.jsonc` (contenido duplicado en dominio `workers.dev`)

---

## Épica ES-01 — Presencia internacional España (Valladolid) ✅ CERRADA

**Origen:** inicio de operaciones en España (2026-12-05). Oficina del socio en Valladolid; se quiere mostrar presencia en España en la web para visibilidad y SEO. El tema legal/fiscal lo gestionará una empresa legal española del socio.
**Decisión del usuario:** mantener AMBAS oficinas (Bogotá 🇨🇴 + Valladolid 🇪🇸) en toda la web; Aviso Legal publicado con placeholders hasta que la firma legal española entregue los datos.
**Datos:** Oficina ES: Calle de Peña Ubiña 1, 47013 Valladolid, España · Tel +34 746 06 31 31. Oficina CO: Cl. 81 #11-08, Chapinero, Bogotá · Tel +57 314 795 0662. Email: sac@ascitgroup.com.
**Rama de trabajo:** `feat/oficina-espana` → merge a `main`

### Tareas

- [x] **ES-01-T01** · Footer: bloques 🇨🇴/🇪🇸 con `MapPin`, dirección (enlace Google Maps) y teléfono (`tel:`)
- [x] **ES-01-T02** · Sección Contacto: columna izquierda → "Nuestras oficinas" con 2 tarjetas + botón "Cómo llegar"
- [x] **ES-01-T03** · Página "Nosotros": sección "Presencia internacional" (subcomponente cliente `InternationalPresence` para i18n, ya que `/about` está hardcodeado)
- [x] **ES-01-T04** · Hero: línea `🇨🇴 Bogotá · 🇪🇸 Valladolid` bajo el tagline
- [x] **ES-01-T05** · Traducciones ES/EN: `offices.*`, `hero.locations`, `legalNotice.*`, `footer.legal.legalNotice`
- [x] **ES-01-T06** · Página Aviso Legal `/legal-notice` (LSSI) con placeholders `[PENDIENTE: Razón social/NIF-CIF/Registro Mercantil]` + enlace en footer + entrada en sitemap
- [x] **ES-01-T07** · SEO: `organizationSchema` con 2 `PostalAddress` (CO+ES), 2 `contactPoint`, email/url/logo; tipo `OrganizationSchema` ampliado a arrays; `sameAs` corregido a las redes reales
- [x] **ES-01-T08** · Fuente única `src/lib/offices.ts` reutilizada en footer/contacto/about/SEO
- [x] **ES-01-T09** · `pnpm build` OK + prueba local `pnpm dev` (rutas 200, sin errores i18n)
- [ ] **ES-01-T10** · **Pendiente del usuario:** la firma legal española entrega Razón social, NIF/CIF y Registro Mercantil → rellenar placeholders en `legal-notice/LegalNoticeClient.tsx`
- [x] **ES-01-T11** · **Fix post-deploy:** las claves i18n salían literales en producción. Causa: el `LanguageContext` hace `fetch('/messages/*.json')` en runtime → se sirve desde `public/messages/`, pero las claves nuevas solo se habían añadido a `frontend/messages/` (que usa next-intl). Corregido añadiéndolas a `public/messages/{es,en}.json`. Emojis de bandera 🇨🇴/🇪🇸 (se veían "CO"/"ES" en Windows) → nuevo componente SVG `ui/Flag.tsx`. Layout de "Presencia internacional" centrado + dirección como enlace a Maps.

> **Lección (para futuras claves i18n):** toda clave nueva debe ir a `frontend/public/messages/{es,en}.json` (fuente que el navegador descarga en runtime). Mantener `frontend/messages/` sincronizado para next-intl.

---

## Historial de sesiones

| Fecha | Épica(s) trabajadas | Tareas completadas | PR |
|-------|--------------------|--------------------|-----|
| 2026-06-01 | S-01 (análisis) | Auditoría OWASP completa, plan redactado | — |
| 2026-06-03 | S-01 (remediación) | T01–T14 completadas, build OK | security/remediacion → main |
| 2026-06-10 | S-01 (cierre) | T13 smoke test OK, T15 aplazada. **Épica S-01 CERRADA ✅** | — |
| 2026-06-10 | F-01 (fix contacto) | T01–T03 completadas, formulario funcional en producción | fix/contact-form-web3forms-key → main |
| 2026-06-23 | D-01 (migración DNS) | T01–T05 (backlog + wrangler.jsonc); T04 cutover NS completado por usuario | — |
| 2026-06-24 | CM-01 (migración Sanity) | T01–T05 completadas. **Épica CM-01 CERRADA ✅** Sanity bajo cuenta corporativa, token rotado | — |
| 2026-06-24 | D-01 (DNS cutover) | T06 smoke test OK — `ascitgroup.com` y `www` resuelven al nuevo sitio. Cutover completo ✅ | — |
| 2026-06-24 | CI-01 (webhook Sanity→GitHub) | Pipeline verde en push. Webhook 401→422 depurado. **Pendiente:** cambiar URL a `workflow_dispatch` y body a `{"ref":"main"}`, probar Redeliver | — |
| 2026-06-24 | UI (footer) | Eliminar ícono de Telegram (`Footer.tsx`) — no se usa profesionalmente. Build + deploy OK. | — |
| 2026-06-24 | SEO-01 (SEO completo) | robots.txt + sitemap.xml (34 URLs, hreflang ES/EN); metadata + OG + canonical en 28 páginas; Schema.org ServiceSchema + BreadcrumbSchema en todos los servicios; keywords colombianas. Build 40 páginas OK, deploy Cloudflare OK. Sitemap enviado a Search Console. **Épica SEO-01 CERRADA ✅** | — |
| 2026-07-05 | B-01 (blog) | Diagnóstico del bug "No hay posts": no era código — deploy `1f8424e` verificado OK, datos publicados, query correcta. Causa raíz = CORS: faltaba `www.ascitgroup.com`/`ascitgroup.com` en CORS Origins de Sanity `4z0gk085`. Usuario los agregó (credentials OFF) → 2 posts visibles sin redeploy. **Épica B-01 CERRADA ✅** T05/T06 (Vercel Analytics 404, CSP Cloudflare Insights) quedan pendientes | — |
| 2026-12-05 | SEO-02 (fix hreflang /en 404) | T01–T04 completadas: eliminados hreflang `xhtml:link` del sitemap y `alternates.languages`/`SEOConfig.languages` en metadata y páginas. `pnpm build` OK. Merge `--no-ff` a `main` (`0b53eb6`) + push → deploy Cloudflare automático. **Épica SEO-02 CERRADA ✅** T05 pendiente del usuario: reenviar sitemap en Search Console. (PR no formal: `gh` CLI no instalado, merge directo por Git.) | fix/seo-hreflang-en-404 → main |
| 2026-12-05 | ES-01 (presencia España) | T01–T09 completadas: oficina Valladolid 🇪🇸 + Bogotá 🇨🇴 en footer, sección Contacto ("Nuestras oficinas"), página Nosotros ("Presencia internacional"), hero y JSON-LD (2 `PostalAddress`). Nueva página `/legal-notice` (LSSI) con placeholders. Traducciones ES/EN. `src/lib/offices.ts` como fuente única. `pnpm build` OK + `pnpm dev` 200 sin errores. **Épica ES-01 CERRADA ✅** T10 pendiente del usuario: datos legales de la firma española para rellenar placeholders. | feat/oficina-espana → main |
| 2026-12-05 | ES-01 (fix i18n + banderas) | T11: claves i18n salían literales en prod → causa: se editó `frontend/messages/` pero el runtime sirve `public/messages/` (fetch del `LanguageContext`). Añadidas a `public/messages/{es,en}.json`. Banderas emoji "CO/ES" en Windows → componente SVG `ui/Flag.tsx`. Layout "Presencia internacional" centrado + dirección enlace a Maps. `pnpm build` OK, banderas SVG y claves verificadas en `out/`. | fix/oficinas-i18n-banderas → main |
| 2026-12-05 | ES-01 (enfoque "dónde operamos") | T12: reenfocar ubicaciones — NO presentarlas como "oficinas" sino como lugares donde se opera. Títulos → "Dónde operamos"/"Where we operate" (Nosotros y Contacto); descripción "Equipo en Colombia y España…". Botón "Cómo llegar" → "Agendar reunión"/"Book a meeting" (lleva a #contact, icono Calendar). Quitados enlaces a Maps en presencia y tarjetas de contacto (dirección como texto); footer conserva Maps y teléfonos. Schema.org sin tocar. Claves i18n `offices.*` sin renombrar (solo valores). `pnpm build` OK; 0 texto visible "oficina/office". | feat/donde-operamos → main |

