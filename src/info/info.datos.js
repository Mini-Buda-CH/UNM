export const INFO_SECTIONS = [
  {
    title: 'Números especiales',
    items: [
      {
        key: 'r-0',
        name: '0',
        text: 'Todos pasan su mano al siguiente jugador.',
      },
      {
        key: 'r-7',
        name: '7',
        text: 'Cambias tu mano con otro jugador a tu elección.',
      },
      {
        key: 'r-10',
        name: '10',
        text: 'Vuelves a jugar de inmediato. Solo con expansión.',
      },
    ],
  },
  {
    title: 'Cartas de acción',
    items: [
      {
        key: 'r-skip',
        name: 'Salta',
        text: 'El siguiente jugador pierde su turno.',
      },
      {
        key: 'r-skipall',
        name: 'Salta a todos',
        text: 'Saltas a todos y juegas otra vez.',
      },
      {
        key: 'r-rev',
        name: 'Reversa',
        text: 'Cambia el sentido. Con 2 jugadores juegas otra vez.',
      },
      {
        key: 'r-discard',
        name: 'Tira un color',
        text: 'Descartas de tu mano todas las cartas de ese color.',
      },
      {
        key: 'r-d2',
        name: '+2',
        text: 'El siguiente toma 2 y pierde su turno. Se puede apilar.',
      },
      {
        key: 'r-d4',
        name: '+4',
        text: 'El siguiente toma 4 y pierde su turno. Se puede apilar.',
      },
    ],
  },
  {
    title: 'Comodines',
    items: [
      {
        key: 'w-rev4',
        name: 'Reversa +4',
        text: 'Cambia el sentido y el siguiente toma 4. Con 2 jugadores la sanción vuelve a ti.',
      },
      {
        key: 'w-d6',
        name: '+6',
        text: 'El siguiente toma 6 y pierde su turno.',
      },
      {
        key: 'w-d10',
        name: '+10',
        text: 'El siguiente toma 10 y pierde su turno.',
      },
      {
        key: 'w-roulette',
        name: 'Ruleta de color',
        text: 'El siguiente elige un color y toma cartas hasta sacar una de ese color.',
      },
    ],
  },
  {
    title: 'Paquete de expansión',
    items: [
      {
        key: 'w-discardall',
        name: 'Descartar todo',
        text: 'Eliges un color y descartas de tu mano todas las cartas de ese color.',
      },
      {
        key: 'w-rev8',
        name: 'Reversa +8',
        text: 'Cambia el sentido y el siguiente toma 8 y pierde su turno.',
      },
      {
        key: 'w-final',
        name: 'Ataque final',
        text: 'Toma 1 por cada acción o comodín de tu mano. Con 7 o más: 25 y los demás 5.',
      },
      {
        key: 'sudden',
        name: 'Muerte súbita',
        text: 'Todos toman cartas hasta tener 24.',
      },
    ],
  },
  {
    title: 'Monedas',
    items: [
      {
        key: 'coin-mercy',
        name: 'Piedad',
        text: 'Descartas toda tu mano y tomas 7 cartas nuevas. Una vez por partida.',
      },
      {
        key: 'coin-nomercy',
        name: 'Sin piedad',
        text: 'Dobla la sanción de tu próxima carta para tomar. Una vez por partida.',
      },
    ],
  },
];

export const REGLAS_URL =
  'https://github.com/Mini-Buda-CH/UNO-No-Mercy/blob/main/docs/reglas.md';

export const INFO_RULES = [
  'Apilar: responde a una carta para tomar con otra de valor igual o mayor.',
  'Con 25 cartas o más quedas eliminado.',
  'Cuando te quede una carta pulsa ¡UNO! o te atraparán y tomarás 2.',
];
