# Marea Negra

Juego de estrategia en pixel art, inspirado en hundir barcos. Prototipo para un jugador contra el Capitán Bruma.

Cada lado elige en secreto 3 de 4 barcos modernos y nombra a uno su buque insignia. Gana quien hunde primero el buque insignia rival.

## Jugar

Abre `index.html` en el navegador. No hay que instalar nada.

## Reglas

- **Movimientos:** 3 por ronda, planeados en secreto. Mover, sonar, señuelo y mina gastan 1; torpedo gasta 2 (máximo uno por ronda).
- **Patrullera:** 2 vidas, se mueve hasta 3 casillas.
- **Fragata:** 2 vidas; mientras flote, el primer sonar de cada ronda es secreto.
- **Portaaviones:** 4 vidas; después de moverse descansa una ronda.
- **Minador:** 2 vidas; mientras flote, puede poner 2 minas por partida en el mar rival.
- **Mina:** el rival no la ve. Quita 1 vida al barco que se mueva a esa casilla o pase por ella, desde la ronda siguiente. No explota bajo un barco quieto.
- **Furia:** si un torpedo te da, la ronda siguiente tienes 4 movimientos.
- **Orden de tiro:** se sortea al empezar y se alterna cada ronda. Un barco hundido ya no dispara.
- **Marea:** el mar se reduce en las rondas 12, 17 y 22. La marea empuja al barco que queda fuera a la casilla abierta más cercana y le quita 1 vida, pero nunca la última. Ese empujón no activa minas. El portaaviones no descansa si su casilla se va a cerrar. En la ronda 30 hay empate.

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
