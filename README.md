# MFE Workspace - Monorepo Structure

Este es un monorepo basado en **Nx** que implementa una arquitectura de **Micro Frontends (MFE)** usando **Module Federation** con Angular.

## 📁 Estructura del Proyecto

```
mfe-workspace/
├── projects/                          # Proyectos de aplicación independientes
│   ├── project-sac/                   # Sistema de Aplicaciones (SAC) - Micro Frontends
│   │   ├── mfe_host/                  # Aplicación host que orquesta los remotes
│   │   ├── mfe_auth/                  # Micro frontend de autenticación
│   │   ├── mfe_user/                  # Micro frontend de gestión de usuarios
│   │   ├── mfe_channel/               # Micro frontend de canales
│   │   ├── mfe_form/                  # Micro frontend de formularios
│   │   └── mfe_massive_edit/          # Micro frontend de edición masiva
│   ├── proyecto-a/                    # Proyecto independiente A
│   ├── proyecto-b/                    # Proyecto independiente B
│   └── proyecto-c/                    # Proyecto independiente C
│
├── shared/                            # Librerías compartidas entre proyectos
│   ├── lib-ui/                        # Componentes UI reutilizables
│   │   ├── src/
│   │   │   ├── lib/
│   │   │   │   ├── components/        # Componentes Angular (buttons, dialogs, tables, etc.)
│   │   │   │   ├── icons/             # Iconos SVG
│   │   │   │   └── styles/            # Estilos globales y temas
│   │   │   └── index.ts               # Punto de entrada público
│   │   ├── tokens/                    # Design tokens (JSON)
│   │   └── scripts/                   # Scripts para generar tokens
│   ├── lib-state/                     # Gestión de estado compartido
│   │   └── src/
│   │       └── lib/
│   │           ├── constants/         # Constantes compartidas
│   │           ├── state/             # Estado global
│   │           └── store/             # Stores (NgRx, etc.)
│   └── lib-core/                      # Utilidades y servicios core
│       └── src/
│           └── lib/
│               ├── config/            # Configuración (API endpoints, etc.)
│               └── http/              # Servicios HTTP compartidos
│
├── dist/                              # Artefactos de build (generado)
│   ├── mfe_host/                      # Build del host
│   ├── mfe_*/                         # Builds de cada micro frontend
│   └── shared/                        # Builds de librerías compartidas
│
├── tmp/                               # Archivos temporales (generado)
│
├── .nx/                               # Cache y datos de Nx (generado)
│
├── node_modules/                      # Dependencias npm (generado)
│
├── nx.json                            # Configuración de Nx
├── tsconfig.base.json                 # Configuración base de TypeScript
├── package.json                       # Dependencias y scripts del workspace
├── jest.config.ts                     # Configuración de Jest
├── jest.preset.js                     # Preset de Jest para Nx
├── eslint.config.mjs                  # Configuración de ESLint
├── Jenkinsfile                        # Pipeline de CI/CD
│
└── [Documentación]
    ├── COMANDOS_CMD.md                # Guía de comandos para CMD
    ├── MIGRACION_A_PROJECTS_SAC.md   # Guía de migración
    └── [otros archivos .md]
```

## 🏗️ Arquitectura

### ¿Por qué esta estructura?

#### 1. **Separación `projects/` vs `shared/`**

**`projects/`** - Aplicaciones independientes
- Cada proyecto puede desplegarse de forma independiente
- Permite múltiples equipos trabajar en paralelo sin conflictos
- Facilita el versionado y despliegue independiente
- Los proyectos pueden usar o no Module Federation según necesidad

**`shared/`** - Código compartido
- Evita duplicación de código común
- Facilita mantenimiento centralizado
- Permite reutilización de componentes, servicios y utilidades
- Las librerías se compilan una vez y se reutilizan

#### 2. **Organización dentro de `projects/`**

**`project-sac/`** - Grupo de Micro Frontends relacionados
- Todos los MFE que trabajan juntos están agrupados
- Comparten configuración y convenciones
- Facilita el desarrollo y despliegue coordinado
- `mfe_host` actúa como orquestador que carga los remotes

**`proyecto-a`, `proyecto-b`, etc.** - Proyectos completamente independientes
- Pueden usar recursos compartidos (`shared/`) si lo necesitan
- No requieren Module Federation
- Despliegue y desarrollo totalmente independiente

#### 3. **Estructura de un Micro Frontend**

Cada MFE en `project-sac/` tiene esta estructura:

```
mfe_auth/
├── src/
│   ├── app/
│   │   ├── remote-entry/              # Punto de entrada para Module Federation
│   │   │   ├── entry.routes.ts        # Rutas expuestas al host
│   │   │   └── entry.ts               # Componente de entrada
│   │   └── [resto de la aplicación]
│   ├── environments/                   # Configuraciones por ambiente
│   ├── main.ts                        # Bootstrap de la aplicación
│   └── styles.scss                    # Estilos específicos
├── public/                            # Assets estáticos
├── vite.config.ts                     # Configuración Vite (dev/build/federation)
├── project.json                       # Configuración de Nx
├── tsconfig.json                      # Configuración TypeScript
└── jest.config.cts                    # Configuración de tests
```

**¿Por qué esta estructura?**
- `remote-entry/` separa claramente lo que se expone al host
- `vite.config.ts` centraliza dev/build y federación en un único punto

#### 4. **Estructura de librerías compartidas**

```
shared/lib-ui/
├── src/
│   ├── lib/
│   │   ├── components/                # Componentes reutilizables
│   │   ├── styles/                    # Estilos y temas
│   │   └── icons/                     # Iconos SVG
│   └── index.ts                       # Barrel export
├── tokens/                            # Design tokens (JSON)
└── scripts/                           # Scripts de build
```

**¿Por qué esta estructura?**
- `lib/` contiene toda la lógica de la librería
- `index.ts` es el punto de entrada público (barrel export)
- `tokens/` separa los design tokens para facilitar su generación
- Estructura plana facilita imports: `@mfe-workspace/lib-ui`

## 🔄 Flujo de Desarrollo

### Desarrollo Local

1. **Servir el host con todos los remotes:**
   ```cmd
   npx nx serve mfe_host --devRemotes=mfe_user,mfe_channel,mfe_auth,mfe_form,mfe_massive_edit
   ```

2. **Servir un proyecto independiente:**
   ```cmd
   npx nx serve mi-proyecto
   ```

### Build

1. **Build de un proyecto:**
   ```cmd
   nx build mfe_host --configuration=production
   ```

2. **Build de librerías compartidas:**
   ```cmd
   nx build lib-ui
   nx build lib-state
   nx build lib-core
   ```

## 📦 Module Federation

### ¿Cómo funciona?

1. **Host (`mfe_host`):**
   - Carga y orquesta los remotes
   - Define las rutas que cargan cada remote
   - Comparte dependencias comunes (Angular, Material, etc.)

2. **Remotes (`mfe_*`):**
   - Se exponen como módulos independientes
   - Cada uno expone sus rutas en `entry.routes.ts`
   - Pueden ejecutarse de forma independiente o como remotes

### Configuración

**`vite.config.ts`** en cada remote y host:
```typescript
{
   plugins: [
      federation({
         name: 'mfe_auth',
         exposes: { './Routes': './src/app/remote-entry/entry.routes.ts' },
         shared: { /* dependencias compartidas */ }
      })
   ]
}
```

**¿Por qué esta configuración?**
- Centraliza build, dev server y federación en Vite
- Reduce configuración duplicada entre herramientas
- Alineada con los targets Nx `@nx/vite:*`

## 🎯 Convenciones y Mejores Prácticas

### Naming
- **Proyectos:** `mfe_*` para micro frontends, nombres descriptivos para proyectos independientes
- **Librerías:** `lib-*` para indicar que son librerías compartidas
- **Tags:** `scope:*` y `type:*` para organización y filtrado

### Rutas
- Todas las rutas en `project.json` son absolutas desde la raíz
- `sourceRoot` siempre especifica la ruta completa
- Paths en `tsconfig.base.json` para imports de librerías compartidas

### Dependencias Compartidas
- Angular core, Material, RxJS se comparten como singletons
- Evita duplicación y problemas de versiones
- Configurado en `vite.config.ts`

## 🚀 Agregar Nuevos Proyectos

Ver [COMANDOS_CMD.md](./COMANDOS_CMD.md) para la guía completa de creación de proyectos.

## 📚 Recursos

- [Nx Documentation](https://nx.dev)
- [Module Federation Guide](https://module-federation.io)
- [Angular Documentation](https://angular.dev)

## 🔧 Troubleshooting

### Problemas comunes

1. **Error de Module Federation:**
   - Limpia el cache: `npx nx reset`
   - Verifica que `remotes` y `exposes` estén correctos en `vite.config.ts`
   - Reinicia el servidor de desarrollo

2. **Problemas con librerías compartidas:**
   - Verifica que los paths estén en `tsconfig.base.json`
   - Asegúrate de que las librerías estén compiladas: `nx build lib-ui`

3. **Cache de Nx:**
   - Si hay comportamientos extraños, limpia: `npx nx reset`
