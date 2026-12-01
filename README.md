# Padul C1 · Test

Aplicación web móvil para preparar el proceso de Administrativo C1 del Ayuntamiento de Padul.

## Instalación en el móvil

La aplicación es una PWA: abre la web publicada con Chrome en Android y elige **Instalar aplicación** (o **Añadir a pantalla de inicio**). Se creará un icono de Padul C1 y se abrirá a pantalla completa. Tras abrirla una primera vez, el contenido de la aplicación queda disponible sin conexión.

## Diseño de estudio

- Selector desplegable con el número y título de cada tema.
- Tests aleatorios de 20 preguntas del tema elegido, sin repeticiones en un mismo intento. Cada tema necesita un banco mínimo de 100 preguntas antes de habilitar sus tests estándar, para que cada intento sea realmente distinto.
- Fallos almacenados por tema y eliminados al responder correctamente en un repaso posterior.
- Enlace de repaso a la norma aplicable tras un fallo.

## Banco de preguntas auditado

La auditoría cubre administraciones de toda España, no solo de Andalucía. Se priorizan los exámenes de Administrativo/a C1 de Administración General local; los de otros subgrupos solo se usarán, identificados como tales, en materias comunes que coincidan con el temario de Padul. El inventario y los enlaces oficiales están en [SOURCES.md](SOURCES.md).

Cada incorporación oficial debe registrar organismo convocante, fecha, enlace directo al cuestionario y enlace a la plantilla correctora o resolución definitiva. No se publicarán en este repositorio copias de los PDFs fuente: se conservarán sus enlaces oficiales.

Mientras se completa el banco, las preguntas de desarrollo existentes se muestran con la etiqueta **“Práctica IA · no oficial”**. No se presentarán como exámenes reales. Para el examen prevalece siempre el texto vigente de la norma y la plantilla definitiva del órgano convocante.
