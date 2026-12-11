# Plan de tarjeta de partido

**Módulo:** react  
**Spec:** `spec.md`

## Archivos de código

- `react/src/components/TarjetaPartido.tsx` para la tarjeta.
- `react/src/App.tsx` para mostrarla en la pantalla principal. El README de React pide ambos archivos.

## Enfoque

- Pasar el partido y los nombres por props. Usar el ID como clave y respetar el orden del archivo.
- Detectar goles ausentes antes de comparar el marcador y mostrar el estado con texto visible.
- Probar por rol o texto visible, según el caso.
