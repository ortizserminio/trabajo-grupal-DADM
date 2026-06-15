# Trabajo Grupal DADM — Contador Interactivo con Ionic + Angular

**Asignatura:** Desarrollo de Aplicaciones para Dispositivos Móviles (DADM)  
**Universidad:** Universidad Miguel Hernández (UMH) — Curso 2025/26  
**Trabajo:** Frameworks Híbridos

## Descripción

Aplicación demo desarrollada para el **Trabajo de Frameworks Híbridos** de DADM. Demuestra el uso de **Ionic con Angular** para construir apps móviles multiplataforma (Android/iOS/Web) desde una única base de código.

## Requisitos

- Node.js 16+
- Ionic CLI: `npm install -g @ionic/cli`
- Android Studio + JDK 11+ (para build Android)

## Crear el proyecto desde cero

```bash
ionic start ContadorApp blank --type=angular
cd ContadorApp
```

Sustituir los archivos de `src/app/home/` con los de esta carpeta.

## Ejecutar en el navegador

```bash
ionic serve
```

## Build para Android

```bash
ionic build
ionic capacitor add android
ionic capacitor sync
ionic capacitor open android
```

En Android Studio: Build → Generate Signed APK / Bundle.

## Funcionalidades

- Contador en pantalla inicializado a 0
- Botón `+` incrementa el contador
- Botón `−` decrementa (controlado por checkbox)
- Campo de texto + botón `Reset` para establecer valor personalizado
- Checkbox "Permitir negativos" controla si el contador puede bajar de 0
- El número se muestra en rojo cuando es negativo

## Uso de IA

El código fue generado con Claude (Anthropic).
- Prompt: "Crea una app Ionic con Angular con contador, botones +/-, reset y checkbox para negativos"
- Error encontrado: FormsModule no importado en standalone component
- Solución: añadir `imports: [IonicModule, CommonModule, FormsModule]` en @Component
