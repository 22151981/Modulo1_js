// Programa de ciclos y condicionales en JavaScript

const prompt = require("prompt-sync")(); // Para leer datos desde consola

let opcion = 0;

while (opcion !== 4) {
  console.log("\n=== MENÚ DE OPCIONES LAYTON===");
  console.log("1. Mostrar tabla de multiplicar (for)");
  console.log("2. Contar números hasta un límite (while)");
  console.log("3. Verificar si un número es par o impar (if/else)");
  console.log("4. Salir");

  opcion = parseInt(prompt("Elige una opción: "));

  switch (opcion) {
    case 1:
      let numero = parseInt(prompt("Ingrese un número para la tabla: "));
      console.log(`Tabla del ${numero}:`);
      for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
      }
      break;

    case 2:
      let limite = parseInt(prompt("Ingrese un límite: "));
      let contador = 1;
      while (contador <= limite) {
        console.log(contador);
        contador++;
      }
      break;

    case 3:
      let valor = parseInt(prompt("Ingrese un número: "));
      if (valor % 2 === 0) {
        console.log(`${valor} es PAR`);
      } else {
        console.log(`${valor} es IMPAR`);
      }
      break;

    case 4:
      console.log("Gracias por usar el programa. ¡Hasta luego!");
      break;

    default:
      console.log("Opción inválida, intenta de nuevo.");
  }
}
