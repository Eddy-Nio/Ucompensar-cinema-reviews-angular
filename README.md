# CineReseñas — Etapa de Transferencia (Angular)

Sitio web de reseñas, sinopsis y calificaciones de películas migrado al framework **Angular 17 (Angular CLI)**. Proyecto académico desarrollado para la asignatura **Desarrollo de Software Web Front-End** del programa de **Ingeniería de Software** en la **Fundación Universitaria Compensar (UCompensar)**.

> Etapa: **Transferencia** — Migración del proyecto base (entregado en HTML/CSS/JS en las etapas de Contextualización y Profundización) al framework Angular CLI, aplicando arquitectura MVC, componentización y enrutamiento.

---

## Autor

- **Edward Iván Becerra Niño**
- Programa: Ingeniería de Software — UCompensar
- Asignatura: Desarrollo de Software Web Front-End

---

## Tecnologías

| Capa | Herramienta |
|---|---|
| Framework | Angular 17 (Angular CLI) |
| Lenguaje | TypeScript 5.4 |
| Estilos | SCSS (Sass) + Bootstrap 5.3 + Bootstrap Icons |
| Plantillas | Sintaxis declarativa de Angular (interpolación, directivas, binding) |
| Routing | `@angular/router` con `RouterModule.forRoot` |
| Control de versiones | Git + GitHub |

---

## Estructura del proyecto

```
APA_Transferencia_EdwardBecerra/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss
│   └── app/
│       ├── app.module.ts             # NgModule raíz
│       ├── app-routing.module.ts     # Routing (Inicio, Contactos, Detalle)
│       ├── app.component.{ts,html,scss}
│       ├── components/               # Componentes reutilizables
│       │   ├── header/
│       │   ├── footer/
│       │   └── pelicula-card/
│       ├── pages/                    # Páginas enrutadas
│       │   ├── inicio/
│       │   ├── contactos/
│       │   └── pelicula-detalle/
│       ├── services/
│       │   └── peliculas.service.ts  # Capa de datos (mock)
│       └── models/
│           └── pelicula.model.ts
├── .gitignore
├── LICENSE
└── README.md
```

---

## Elementos exigidos por la guía de la actividad

| Requisito de la guía | Dónde se cumple |
|---|---|
| Página de Inicio | `src/app/pages/inicio/` |
| Página de Contactos | `src/app/pages/contactos/` |
| Creación de componentes con Angular | `src/app/components/` y `src/app/pages/` |
| Enrutamiento de páginas con Angular | `src/app/app-routing.module.ts` |
| Repositorio remoto | GitHub (ver Entrega académica) |

---

## Arquitectura MVC en Angular

Angular implementa una variante del patrón **MVC / MVVM** ampliamente reconocida:

- **Modelo (Model):** interfaces TypeScript (`models/pelicula.model.ts`) y el `PeliculasService` (`services/peliculas.service.ts`), que encapsulan los datos y la lógica de negocio.
- **Vista (View):** las plantillas HTML de cada componente (`*.component.html`), con la sintaxis declarativa de Angular (`{{ }}`, `*ngFor`, `*ngIf`, `[ ]`, `( )`, `[(ngModel)]`).
- **Controlador (Controller):** las clases TypeScript de los componentes (`*.component.ts`), que reciben datos del servicio, exponen estado a la vista y manejan eventos.

El **Router** (`app-routing.module.ts`) actúa como *front controller* que selecciona qué vista renderizar a partir de la URL.

---

## Componentes Angular implementados

| Componente | Tipo | Responsabilidad |
|---|---|---|
| `AppComponent` | Layout | Compone header, `<router-outlet>` y footer. |
| `HeaderComponent` | Presentational | Navegación principal (Inicio, Contactos). |
| `FooterComponent` | Presentational | Información institucional y año dinámico. |
| `PeliculaCardComponent` | Presentational (`@Input`) | Tarjeta reutilizable de película en la grilla. |
| `InicioComponent` | Container | Filtra y lista todas las películas + Top 5. |
| `ContactosComponent` | Container | Formulario reactivo con validación. |
| `PeliculaDetalleComponent` | Container | Consume `:id` de la ruta y muestra la ficha. |

---

## Enrutamiento

`src/app/app-routing.module.ts`

```ts
const routes: Routes = [
  { path: '',            component: InicioComponent,           title: 'CineReseñas - Inicio' },
  { path: 'inicio',      redirectTo: '', pathMatch: 'full' },
  { path: 'contactos',   component: ContactosComponent,        title: 'CineReseñas - Contactos' },
  { path: 'pelicula/:id', component: PeliculaDetalleComponent, title: 'CineReseñas - Detalle' },
  { path: '**',          redirectTo: '' },
];
```

- `''` → Inicio.
- `/inicio` → redirección a `''` (alias de la home).
- `/contactos` → Página de contactos.
- `/pelicula/:id` → Detalle de cada película (8 películas migradas).
- `**` → cualquier URL desconocida vuelve al inicio.

---

## Cómo ejecutar el proyecto localmente

Requisitos:

- Node.js 18 o superior
- Angular CLI: `npm install -g @angular/cli`

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo
npm start
# o:  ng serve --open

# 3. Compilar para producción
npm run build
```

El servidor de desarrollo queda disponible en `http://localhost:4200/`. Cualquier cambio en los archivos `*.ts` / `*.html` / `*.scss` recarga la aplicación automáticamente.

---

## Entrega académica

- **Repositorio remoto:** GitHub (público) — la URL exacta se incluye en `APA_Transferencia_EdwardBecerra.docx`.
- **Plataforma:** UCompensar — Solución E-Learning.
- **Etapa:** Transferencia.
- **Año:** 2026.

> Nota sobre Bitbucket: la guía sugiere Bitbucket; sin embargo, por inconvenientes técnicos previos con el registro de cuenta (documentados en la etapa de Profundización), se mantiene GitHub como repositorio público equivalente. El objetivo pedagógico —tener el código bajo control de versiones distribuido y accesible— se cumple igualmente.

---

## Licencia

Proyecto académico bajo licencia MIT. Consulta el archivo [LICENSE](LICENSE).
