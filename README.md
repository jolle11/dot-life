# dot life

Aplicación web para visualizar la vida como una cuadrícula de puntos. Cada punto representa una semana, un mes o un año. La idea es convertir el tiempo en algo tangible: ver de un vistazo cuánto has vivido, cuánto te queda según una esperanza de vida estimada y qué hitos han marcado tu recorrido.

**Demo:** [dotlifeapp.vercel.app](https://dotlifeapp.vercel.app)

## Qué es el producto

`dot life` es un "life calendar" interactivo:

- Introduces tu fecha de nacimiento.
- Ajustas una esperanza de vida.
- Eliges si quieres ver la vida en semanas, meses o años.
- La app pinta una cuadrícula donde lo vivido aparece marcado y lo futuro queda pendiente.
- Puedes añadir hitos personales con color para convertir la cuadrícula en una línea temporal visual.

No es una herramienta médica ni una calculadora demográfica. La esperanza de vida es un valor manual que usa la app para construir la visualización.

## Qué incluye

- Vista en `weeks`, `months` o `years`.
- Selector de forma de punto: `circle`, `square`, `diamond`.
- Hitos puntuales o por rango de fechas.
- Panel de estadísticas con métricas básicas y métricas "fun stats".
- La vista elegida se refleja en la URL (`?view=months`).
- Descarga de la cuadrícula en PNG.
- Exportación e importación de datos en JSON (copia de seguridad o migración entre navegadores).
- Enlace compartible en modo solo lectura.
- Tema claro/oscuro con preferencia del sistema.
- Interfaz traducida a 15 idiomas: `es`, `ca`, `en`, `fr`, `de`, `pt`, `it`, `nl`, `gl`, `eu`, `ja`, `ko`, `zh`, `ar`, `hi`.
- Atajos de teclado para cambiar de vista y abrir ayuda.

## Cómo funciona

La app no depende de backend. Todo ocurre en cliente:

- La configuración principal se guarda en `localStorage`.
- El tema y el idioma también se guardan en `localStorage`.
- Cuando compartes una vista, el estado relevante se serializa en la URL.
- Puedes descargar tus datos como JSON y volver a importarlos en otro navegador o dispositivo.
- Si se abre una URL compartida, la app entra en modo compartido y muestra esa configuración en solo lectura.

Esto hace que el producto sea simple de desplegar, barato de operar y bastante portable.

## Persistencia y privacidad

Datos guardados en navegador:

| Clave | Contenido |
| --- | --- |
| `dot-life-config` | Fecha de nacimiento, esperanza de vida, modo de vista, hitos y forma del punto |
| `dot-life-theme` | Preferencia de tema (`light` o `dark`) |
| `dot-life-locale` | Idioma seleccionado |

Consideraciones importantes:

- No hay cuentas de usuario.
- No hay base de datos.
- No hay API propia.
- La fecha de nacimiento y los hitos no salen del navegador salvo que el usuario comparta la URL o exporte sus datos.
- Las vistas compartidas se marcan con `noindex` para evitar indexación en buscadores.

## Configuración por defecto

La app arranca con estos valores base:

| Campo | Valor |
| --- | --- |
| `birthDate` | `""` |
| `lifeExpectancy` | `80` |
| `viewMode` | `weeks` |
| `milestones` | `[]` |
| `dotShape` | `circle` |

No hay variables de entorno requeridas en este proyecto.

## Stack técnico

- `Next.js 16` con App Router
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `Framer Motion`
- `@phosphor-icons/react`
- `html-to-image` para exportación PNG
- `Biome` para lint y format

En `next.config.ts` está activado `reactCompiler: true`.

## Requisitos

- `Node.js` 20 o superior recomendado
- `pnpm` recomendado

El repositorio también incluye `package-lock.json`, así que puedes usar `npm`, pero el proyecto está planteado principalmente para `pnpm`.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

La app quedará disponible en [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Arranca el servidor de desarrollo |
| `pnpm build` | Genera la build de producción |
| `pnpm start` | Sirve la build de producción |
| `pnpm lint` | Ejecuta `biome check` |
| `pnpm format` | Formatea el código con Biome |

## Estructura del proyecto

```text
app/           Rutas, layout global, metadata, sitemap, manifest e imágenes sociales
components/    UI principal: grid, paneles, drawers, formularios y diálogos
lib/           Tipos, cálculos, i18n, persistencia, share y utilidades
public/        Assets estáticos
```

Piezas importantes:

- `components/ui.tsx` y `components/Dialog.tsx`: botones, campos, selector segmentado y modal comunes.
- `components/HomeClient.tsx`: orquestación principal de estado, carga local, tema, idioma, export y share.
- `components/DotGrid.tsx`: renderizado de la cuadrícula y lógica visual de puntos e hitos.
- `components/StatsPanel.tsx`: métricas de vida vivida/restante.
- `components/MilestoneList.tsx` y `components/MilestoneDialog.tsx`: lista de hitos y diálogo para crearlos o editarlos.
- `components/SettingsDrawer.tsx`: configuración principal.
- `lib/initScript.ts`: aplica el tema y evita el parpadeo de la bienvenida antes de hidratar.
- `lib/storage.ts`: persistencia local y validación/normalización de datos importados.
- `lib/share.ts`: serialización/deserialización del modo compartido.
- `lib/calculations.ts`: cálculos de fechas, unidades y estadísticas.
- `lib/i18n/`: traducciones.

## Compartir vistas

Cuando el usuario genera un enlace:

- Se codifican `viewMode`, `lifeExpectancy`, `birthDate` y los hitos.
- Los hitos se guardan como offsets respecto a la fecha de nacimiento.
- La vista compartida reconstruye una configuración equivalente en cliente.

Eso permite compartir una versión fiel de la cuadrícula sin necesidad de persistencia en servidor.

## Exportar e importar datos

Desde Ajustes puedes guardar una copia, un archivo `dot-life-data-YYYY-MM-DD.json` con este formato:

```json
{
  "app": "dot-life",
  "version": 1,
  "exportedAt": "2026-01-01T00:00:00.000Z",
  "locale": "es",
  "theme": "dark",
  "config": {
    "birthDate": "1990-05-17",
    "lifeExpectancy": 80,
    "viewMode": "weeks",
    "milestones": [],
    "dotShape": "circle"
  }
}
```

Al importar (`lib/storage.ts` → `parseImportedConfig`):

- Se acepta tanto el objeto completo como un `config` suelto.
- Los valores se validan y normalizan: fechas inválidas se descartan, la esperanza de vida se acota a su rango, y vista/forma desconocidas vuelven al valor por defecto.
- Los hitos sin etiqueta o con fecha inválida se ignoran; si falta `id` o `color` se generan automáticamente.

## UX y accesibilidad

Atajos disponibles:

- `W`: vista por semanas
- `M`: vista por meses
- `Y`: vista por años
- `?`: abrir/cerrar ayuda
- `Esc`: cerrar ayuda o drawer

Además:

- El drawer lateral soporta gestos táctiles.
- Los modales usan focus trap.
- Los puntos tienen etiquetas accesibles para lector de pantalla.

## Despliegue

El proyecto se puede desplegar tal cual en Vercel o en cualquier entorno capaz de servir una app Next.js.

Build de producción:

```bash
pnpm build
pnpm start
```

No requiere secretos ni configuración especial para arrancar.

## Notas operativas

- El layout carga dos scripts externos de analítica (sin cookies ni datos de la configuración del usuario):
  - [Umami](https://umami.is) autoalojado en `https://umamis.up.railway.app/script.js`.
  - OneDollarStats desde `https://assets.onedollarstats.com/stonks.js`.
- La exportación PNG se hace en cliente usando `html-to-image`.
- Sin JavaScript, la app muestra un fallback informativo, pero la funcionalidad principal requiere JS.

## Autor

Jordi Ollé Ballesté
