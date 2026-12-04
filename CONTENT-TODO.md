# Pendientes de contenido antes de publicar OdontoPla

Este sitio (Astro + Tailwind) está completo en estructura, SEO, legal y diseño.
Lo único que falta son datos reales del negocio que no se han podido verificar
en Drive ni en la reunión. Editar `src/data/site.ts` para casi todo.

## Bloqueantes para publicar

- [x] **Equipo**: nombres y cargo confirmados por Cesar (Vanessa Unda y Felipe -odontólogos-, Jobim Herrera, Ricardo Unda, Valentina) → ya en `src/data/site.ts` (`team`).
  - [ ] Nº de colegiado de Vanessa y Felipe (obligatorio para publicar como profesionales sanitarios).
  - [ ] Apellido de Felipe y de Valentina.
  - [ ] Foto de cada uno (opcional).
- [ ] **Precios reales** (opcional publicarlos o mantener "presupuesto personalizado").
- [ ] **Horario de atención** → `site.hours` en `src/data/site.ts`.
- [ ] **Datos legales**: razón social, NIF y nº de registro sanitario → completar en `aviso-legal.astro` y `politica-de-privacidad.astro` (marcados como `[PENDIENTE]`). Recomendable revisión por un asesor legal por tratarse de publicidad sanitaria.
- [ ] **Email corporativo**: crear en Google Workspace y poner en `site.contact.emailCorporate` (sustituye al Gmail personal actual).
- [ ] **Formulario de contacto**: crear cuenta gratuita en [web3forms.com](https://web3forms.com), pegar el `access_key` en `site.contactFormAccessKey`. Sin esto, la web muestra teléfono/WhatsApp como alternativa (ya funciona así).

## Recomendable, no bloqueante

- [ ] Fotos reales de la clínica (fachada, sala de espera, gabinete) para sustituir el hero ilustrado.
- [ ] Redes sociales (Instagram/Facebook/Google Business) → `site.social`.
- [ ] Testimonios reales de pacientes (con su consentimiento).
- [ ] Licencia de la tipografía **Meriva** (fuente oficial de titulares del manual de marca). Mientras tanto se usa "Plus Jakarta Sans" (gratuita) como sustituta — ver nota en `src/styles/global.css`.

## Pendiente de infraestructura (requiere que Cesar/la clienta creen las cuentas)

- [ ] Cuenta de Cloudflare (gratuita) para el hosting.
- [ ] Cuenta de Google Workspace (~7€/mes) para el correo corporativo.
- [ ] Repositorio Git (GitHub/GitLab) para conectar el despliegue continuo a Cloudflare Pages.
