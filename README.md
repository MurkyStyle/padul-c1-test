# Padul C1 · Test

Aplicación web móvil para preparar el proceso de Administrativo C1 del Ayuntamiento de Padul.

## Instalación en el móvil

La aplicación es una PWA: abre la web publicada con Chrome en Android y elige **Instalar aplicación** (o **Añadir a pantalla de inicio**). Se creará un icono de Padul C1 y se abrirá a pantalla completa. Tras abrirla una primera vez, el contenido de la aplicación queda disponible sin conexión.

## Diseño de estudio

- Selector desplegable con el número y título de cada tema.
- Tests aleatorios de 20 preguntas del tema elegido, sin repeticiones en un mismo intento. El test se habilita con 20 preguntas disponibles; 100 por tema es el objetivo de amplitud del banco. Los temas con menos de 20 preguntas aún no permiten iniciar el test estándar.
- Fallos almacenados por tema y eliminados al responder correctamente en un repaso posterior.
- Enlace de repaso a la norma aplicable tras un fallo.

## Banco de preguntas auditado

La auditoría cubre administraciones de toda España, no solo de Andalucía. Se priorizan los exámenes de Administrativo/a C1 de Administración General local; los de otros subgrupos solo se usarán, identificados como tales, en materias comunes que coincidan con el temario de Padul. El inventario y los enlaces oficiales están en [SOURCES.md](SOURCES.md).

Cada incorporación oficial debe registrar organismo convocante, fecha, enlace directo al cuestionario y enlace a la plantilla correctora o resolución definitiva. No se publicarán en este repositorio copias de los PDFs fuente: se conservarán sus enlaces oficiales.

La aplicación contiene preguntas oficiales cotejadas con el cuestionario y la plantilla, y preguntas de práctica redactadas para completar temas con menos exámenes disponibles. Estas últimas aparecen identificadas en pantalla como **«Práctica IA · no oficial»**. Para el examen prevalece siempre el texto vigente de la norma y la plantilla definitiva del órgano convocante.
