# Codenity Logo - Uso con Tailwind CSS

## 📦 Archivos Generados

- `codenity-logo.svg` - Logo con `currentColor` (fondo transparente)
- `codenity-logo-black-bg.svg` - Logo con fondo negro
- `CodenityLogo.tsx` - Componente React/TypeScript
- `codenity-tailwind-demo.html` - Demo interactivo

## 🎨 SVG con currentColor

El logo usa `currentColor` para heredar el color del elemento padre. Esto te permite cambiar el color del logo simplemente aplicando clases de Tailwind:

```html
<!-- Blanco -->
<div class="text-white">
  <svg class="w-16 h-16" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
    <path d="M 60 20 L 30 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="1"/>
    <path d="M 50 50 L 20 80" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    <path d="M 50 40 L 40 50" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
  </svg>
</div>

<!-- Azul -->
<div class="text-blue-500">
  <svg class="w-16 h-16" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
    <path d="M 60 20 L 30 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="1"/>
    <path d="M 50 50 L 20 80" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    <path d="M 50 40 L 40 50" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
  </svg>
</div>

<!-- Verde -->
<div class="text-green-500">
  <svg class="w-16 h-16" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
    <path d="M 60 20 L 30 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="1"/>
    <path d="M 50 50 L 20 80" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    <path d="M 50 40 L 40 50" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
  </svg>
</div>
```

## ⚛️ Componente React

```tsx
import { CodenityLogo } from './CodenityLogo';

function App() {
  return (
    <div>
      {/* Logo blanco */}
      <div className="text-white">
        <CodenityLogo className="w-16 h-16" />
      </div>

      {/* Logo azul */}
      <div className="text-blue-500">
        <CodenityLogo className="w-24 h-24" />
      </div>

      {/* Logo con tamaño personalizado */}
      <div className="text-purple-500">
        <CodenityLogo size={64} />
      </div>
    </div>
  );
}
```

## 🎯 Ejemplos de Colores

```html
<!-- Colores primarios -->
<div class="text-blue-500"><CodenityLogo /></div>
<div class="text-red-500"><CodenityLogo /></div>
<div class="text-green-500"><CodenityLogo /></div>

<!-- Colores secundarios -->
<div class="text-purple-500"><CodenityLogo /></div>
<div class="text-pink-500"><CodenityLogo /></div>
<div class="text-orange-500"><CodenityLogo /></div>

<!-- Colores neutros -->
<div class="text-white"><CodenityLogo /></div>
<div class="text-gray-500"><CodenityLogo /></div>
<div class="text-black"><CodenityLogo /></div>

<!-- Colores personalizados -->
<div class="text-cyan-400"><CodenityLogo /></div>
<div class="text-indigo-600"><CodenityLogo /></div>
```

## 📏 Tamaños

```html
<!-- Tamaños predefinidos de Tailwind -->
<svg class="w-4 h-4" ...>   <!-- 16px -->
<svg class="w-8 h-8" ...>   <!-- 32px -->
<svg class="w-12 h-12" ...> <!-- 48px -->
<svg class="w-16 h-16" ...> <!-- 64px -->
<svg class="w-24 h-24" ...> <!-- 96px -->
<svg class="w-32 h-32" ...> <!-- 128px -->

<!-- Tamaños personalizados -->
<svg class="w-[50px] h-[50px]" ...>
<svg style="width: 100px; height: 100px" ...>
```

## 🔧 Hover y Estados

```html
<!-- Cambiar color al hacer hover -->
<div class="text-gray-400 hover:text-white transition-colors">
  <svg class="w-16 h-16" viewBox="0 0 80 80">...</svg>
</div>

<!-- Botón con logo -->
<button class="text-blue-500 hover:text-blue-600 active:text-blue-700">
  <svg class="w-6 h-6" viewBox="0 0 80 80">...</svg>
</button>
```

## 🌓 Dark Mode

```html
<!-- Adaptable a dark mode -->
<div class="text-gray-900 dark:text-white">
  <svg class="w-16 h-16" viewBox="0 0 80 80">...</svg>
</div>
```

## 💡 Ventajas de currentColor

1. **Hereda el color automáticamente** - No necesitas definir colores en el SVG
2. **Compatible con Tailwind** - Usa cualquier clase de color: `text-blue-500`, `text-red-400`, etc.
3. **Responsive** - El color se adapta según el contexto
4. **Dark mode ready** - Funciona perfectamente con `dark:text-white`
5. **Hover states** - Cambia de color con `hover:text-*`
6. **Más limpio** - No necesitas crear múltiples versiones del SVG

## 📦 Archivo SVG Completo

```svg
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none">
  <path d="M 60 20 L 30 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="1"/>
  <path d="M 50 50 L 20 80" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
  <path d="M 50 40 L 40 50" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
</svg>
```

## 🚀 Uso en Diferentes Frameworks

### Next.js
```tsx
import Image from 'next/image';
import { CodenityLogo } from '@/components/CodenityLogo';

export default function Header() {
  return (
    <div className="text-white">
      <CodenityLogo className="w-12 h-12" />
    </div>
  );
}
```

### Vue 3
```vue
<template>
  <div class="text-blue-500">
    <svg class="w-16 h-16" viewBox="0 0 80 80" fill="none">
      <path d="M 60 20 L 30 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="1"/>
      <path d="M 50 50 L 20 80" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
      <path d="M 50 40 L 40 50" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
    </svg>
  </div>
</template>
```

### Svelte
```svelte
<script>
  let color = 'text-purple-500';
</script>

<div class={color}>
  <svg class="w-16 h-16" viewBox="0 0 80 80" fill="none">
    <path d="M 60 20 L 30 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="1"/>
    <path d="M 50 50 L 20 80" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    <path d="M 50 40 L 40 50" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
  </svg>
</div>
```

¡Listo para usar! 🎉
