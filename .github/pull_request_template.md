## Qué hace
<!-- Resumen corto del cambio -->

## Requisitos que cubre
<!-- Ej.: RF-04, RN-05, RT-B09 -->

## Cómo probarlo
<!-- Petición de Postman o pantalla, y con qué usuario del seed -->

## Checklist
- [ ] La rama sale de `test` y este PR apunta a `test` (o es el pase de `test` → `dev`)
- [ ] Levanta con `docker compose up --build`
- [ ] Respeta el contrato (`docs/contrato-api.md`) y Postman está actualizado si toca la API
- [ ] Códigos HTTP y formato de error correctos
- [ ] Sin secretos, sin `console.log` de depuración, sin código comentado
