// Ejemplo de clase con métodos en JavaScript

class Calculadora {
  constructor(nombre) {
    this.nombre = nombre;
  }

  // Método para mostrar una tabla de multiplicar (usa for)
  tablaMultiplicar(numero) {
    console.log(`Tabla del ${numero}:`);
    for (let i = 1; i <= 10; i++) {
      console.log(`${numero} x ${i} = ${numero * i}`);
    }
  }

  // Método para contar números hasta un límite (usa while)
  contarHasta(limite) {
    let contador = 1;
    while (contador <= limite) {
      console.log(contador);
      contador++;
    }
  }

  // Método para verificar si un número es par o impar (usa if/else)
  verificarParImpar(numero) {
    if (numero % 2 === 0) {
      console.log(`${numero} es PAR`);
    } else {
      console.log(`${numero} es IMPAR`);
    }
  }

  // Método con switch para elegir qué hacer
  ejecutarOpcion(opcion, valor) {
    switch (opcion) {
      case 1:
        this.tablaMultiplicar(valor);
        break;
      case 2:
        this.contarHasta(valor);
        break;
      case 3:
        this.verificarParImpar(valor);
        break;
      default:
        console.log("Opción inválida");
    }
  }
}

// Uso de la clase y sus métodos
const miCalculadora = new Calculadora("Mi Calculadora");

console.log("=== DEMO DE MÉTODOS ===");
miCalculadora.ejecutarOpcion(1, 5); // Tabla del 5
miCalculadora.ejecutarOpcion(2, 7); // Contar hasta 7
miCalculadora.ejecutarOpcion(3, 10); // Verificar si 10 es par
rl.close();