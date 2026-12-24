# Marea Negra

Juego de estrategia en pixel art, inspirado en hundir barcos. Prototipo para un jugador contra el Capitán Bruma.

Cada lado esconde un tesoro en uno de sus tres barcos. Gana quien hunde primero el tesoro rival.

## Jugar

Abre `index.html` en el navegador. No hay que instalar nada.

## Reglas

- **Movimientos:** 3 por ronda, planeados en secreto. Mover, sonar y señuelo gastan 1; torpedo gasta 2 (máximo uno por ronda).
- **Lancha:** 1 vida, se mueve hasta 3 casillas.
- **Velero:** 2 vidas; mientras flote, el primer sonar de cada ronda es secreto.
- **Acorazado:** 4 vidas; después de moverse descansa una ronda.
- **Furia:** si un torpedo te da, la ronda siguiente tienes 4 movimientos.
- **Orden de tiro:** se sortea al empezar y se alterna cada ronda. Un barco hundido ya no dispara.
- **Marea:** el mar se reduce en las rondas 12, 17 y 22. En la ronda 30 hay empate.

## Pruebas

Con Node.js:

```sh
node prueba.mjs          # reglas y simulaciones
node prueba.mjs azar     # solo Bruma contra un jugador al azar
node prueba.mjs capitan  # solo Bruma contra Bruma
```

## Pendiente

- Probar en celular.
- Partidas contra otras personas.

## Revisión de cambios

Los PRs de este repo los revisa automáticamente el revisor de `goncloud-pr-review`, que deja un comentario con lo que encontró. Los borradores se revisan al marcarlos como listos, y los PRs que vienen de un fork no se revisan solos. Para repetir la revisión del mismo commit, comenta `ai-review: revisar` en el PR.
