# Changesets

## ¿Qué es un changeset?

Un changeset es un archivo que describe qué paquetes han cambiado y cómo (major, minor, patch).

## Cómo crear un changeset

```bash
pnpm changeset
```

Esto te preguntará:
1. ¿Qué paquetes han cambiado?
2. ¿Qué tipo de cambio es? (major, minor, patch)
3. Resumen del cambio

## Ejemplo de changeset

Cuando ejecutas `pnpm changeset`, se crea un archivo como:

```markdown
---
"@simple-monorepo/format": patch
"@simple-monorepo/validators": patch
---

Fix: Corrección en validación de emails
```

## Tipos de versiones (Semantic Versioning)

- **major** (1.0.0 → 2.0.0): Breaking changes - Cambios que rompen compatibilidad
- **minor** (1.0.0 → 1.1.0): New features - Nuevas funcionalidades (sin romper)
- **patch** (1.0.0 → 1.0.1): Bug fixes - Corrección de bugs

## Workflow completo

```bash
# 1. Hacer cambios en el código
# Edita archivos en lib/typescript/format/

# 2. Crear changeset
pnpm changeset
# Selecciona: @simple-monorepo/format
# Tipo: patch
# Mensaje: "Fix: Corrección en formateo de moneda"

# 3. Commit los cambios + el changeset
git add .
git commit -m "fix: corrección en formateo de moneda"

# 4. Actualizar versiones (cuando estés listo para release)
pnpm version
# Esto actualiza package.json y genera CHANGELOG.md

# 5. Commit las versiones actualizadas
git add .
git commit -m "chore: version packages"

# 6. Publicar (si tienes configurado npm)
pnpm release
```

## Configuración (.changeset/config.json)

```json
{
  "access": "public",              // "public" o "restricted" para npm
  "baseBranch": "main",            // Branch principal
  "updateInternalDependencies": "patch",  // Cómo actualizar deps internas
  "ignore": ["@simple-monorepo/web"]     // Paquetes a ignorar
}
```

## Tips

- Crea changesets frecuentemente, no esperes a acumular cambios
- Escribe mensajes descriptivos
- Un changeset puede afectar múltiples paquetes
- Los changesets se commitean junto con tu código
