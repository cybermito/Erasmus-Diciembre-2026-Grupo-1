// Comentario de una sola línea

/**
 * Comentario de varias
 * líneas
 */

// alert('Hola Javascript');

console.log('Hola Javascript');

/**
 * Variables y constantes, definición
 * let nombreVariable
 * const nombreConstante
 */

let precioTotal = 0;
const precioV60 = 5.0;

let miVariable = 5; // Tipo int
miVariable = 'Hola'; // Cambiado a String

// typeof nombreVariable

console.log(typeof miVariable);

// listas / arrays en JS

let productos = ['V60', 'Kyoto Drip', 'Siphon', 'Prensa Francesa'];

// Acceder a un elemento de la lista

console.log(productos[0]);
console.log(productos[2]);

// bucles (for, while, do while, forEach)
console.log('comienza el bucle');
for (let i = 0; i < productos.length; i++) {
  console.log(productos[i]);
}
console.log('finaliza el bucle');

// Otra forma de recorrer una lista
console.log('comienza el foreach');
productos.forEach((element) => {
  console.log(element);
});

// Condicionales if/else/ else if

const MAXCUPSFORDAY = 50;
let numberOfCupsSelected = 5;
let totalOfCupsToday = 10;

totalOfCupsToday += numberOfCupsSelected;

if (totalOfCupsToday >= MAXCUPSFORDAY) {
  console.log('No se pueden reservar más tazas');
} else {
  console.log('Reservadas ', numberOfCupsSelected, 'tazas');
}

// Cómo acceder al DOM
const webPageTitle = document.querySelector('.portada-titulo');

console.log(webPageTitle);
webPageTitle.textContent = 'Chachi Café';

const paragraph = document.querySelector('p');

const reservarTaza = document.querySelector('#inicio a');

function alertaTaza() {
  alert('Has pulsado reservar taza');
}

// Creamos un escuchador de eventos
reservarTaza.addEventListener('click', alertaTaza);
