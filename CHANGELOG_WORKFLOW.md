# Workflow de Changesets - Guía Rápida

## 🎯 Caso de Uso: Hacer un cambio y publicarlo

### Escenario: Fix en el paquete format

```bash
# 1. Editar el código
# Corregir un bug en lib/typescript/format/src/format.ts

# 2. Crear changeset
pnpm changeset

# Responde:
# ✓ Which packages would you like to include? 
#   → @simple-monorepo/format (espacio para seleccionar)
# ✓ Which packages should have a patch bump?
#   → @simple-monorepo/format
# ✓ Please enter a summary for this change
#   → Fix: Corrección en formato de moneda para EUR

# 3. Se crea: .changeset/algo-random.md
---
"@simple-monorepo/format": patch
---

Fix: Corrección en formato de moneda para EUR

# 4. Commit el código Y el changeset
git add .
git commit -m "fix(format): corrección en formato EUR"

# 5. Revisar cambios pendientes
pnpm changeset status
# Muestra: format será bumpeado a 1.0.1 (si está en 1.0.0)
```

## 📦 Actualizar Versiones y Publicar

```bash
# 1. Actualizar versiones (cuando estés listo)
pnpm version

# Esto:
# - Lee todos los changesets en .changeset/
# - Actualiza package.json de @simple-monorepo/format (1.0.0 → 1.0.1)
# - Genera/actualiza CHANGELOG.md
# - Elimina los archivos .changeset/*.md procesados

# 2. Commit las versiones actualizadas
git add .
git commit -m "chore: version packages"

# 3. Publicar a npm (si estás listo)
pnpm release
# Esto hace: pnpm build && changeset publish
```

## 🔄 Caso: Múltiples paquetes cambiaron

```bash
# 1. Hacer cambios en format y validators
vim lib/typescript/format/src/format.ts
vim lib/typescript/validators/src/validators.ts

# 2. Crear changeset
pnpm changeset

# Selecciona AMBOS paquetes:
# ✓ Which packages would you like to include?
#   ✓ @simple-monorepo/format
#   ✓ @simple-monorepo/validators

# Tipos:
# - format: minor (nueva feature)
# - validators: patch (bug fix)

# 3. Summary:
# "feat: nueva función formatDate en format, fix en isEmail en validators"

# 4. El changeset será:
---
"@simple-monorepo/format": minor
"@simple-monorepo/validators": patch
---

feat: nueva función formatDate en format, fix en isEmail en validators
```

## 🎨 Tipos de Cambios (Semantic Versioning)

| Tipo | Cuándo | Ejemplo | Versión |
|------|--------|---------|---------|
| **patch** | Bug fixes | Fix: corrección de typo | 1.0.0 → 1.0.1 |
| **minor** | New features | Feat: nueva función | 1.0.0 → 1.1.0 |
| **major** | Breaking changes | BREAKING: cambio de API | 1.0.0 → 2.0.0 |

## ⚡ Comandos Rápidos

```bash
# Crear changeset
pnpm changeset

# Ver qué va a cambiar
pnpm changeset status

# Actualizar versiones (local)
pnpm version

# Publicar a npm
pnpm release
```

## 🚫 Lo que NO debes hacer

❌ **NO** edites manualmente los `package.json` versions
❌ **NO** edites manualmente los `CHANGELOG.md`
❌ **NO** elimines los archivos `.changeset/*.md` manualmente
❌ **NO** hagas `npm version` o `npm publish` directamente

✅ Deja que changesets maneje todo automáticamente

## 🔍 Casos Especiales

### Cambio que afecta dependencias internas

Si cambias `format` y `validators` depende de `format`:

```bash
pnpm changeset
# Selecciona solo format
# Tipo: minor

# Changesets automáticamente bumpeará validators también
# porque es una dependencia interna (updateInternalDependencies: "patch")
```

### Pre-releases (versiones beta)

```bash
# Entrar en modo pre-release
pnpm changeset pre enter beta

# Crear changesets normalmente
pnpm changeset

# Versionar
pnpm version
# Crea: 1.0.0-beta.0

# Salir de pre-release
pnpm changeset pre exit
```

## 📚 Más Información

- [Documentación oficial](https://github.com/changesets/changesets)
- [.changeset/README_ES.md](./.changeset/README_ES.md)
- [README.md](./README.md)
