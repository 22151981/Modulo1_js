let usuario =  "Premium"; // Puedes cambiar el valor a "Estudiante", "Premium", "Normal" o cualquier otro para probar diferentes casos
let preciobase= 1500;
let descuento = 0;
let a= 20
let b= 30
let c= 40

if (usuario == "vip") {
    descuento = preciobase * 0.5; // 5% descuento para usuarios VIP
}

else if (usuario == "Estudiante") {
    descuento = preciobase * 0.3; // 3% descuento para estudiantes
}
else if (usuario == "Premium") {
    descuento = preciobase * 0.15; // 15% descuento para usuarios Premium
}
else if (usuario == "normal") {
    descuento = 0; // Sin descuento para usuarios normales
}
    //calcular el precio final después de aplicar el descuento
    let totalPagar = preciobase - descuento;

    console.log('usuario: ' + usuario);
    console.log('precio base: ' + preciobase);
    console.log('descuento: ' + descuento);
    console.log('total a pagar: ' + totalPagar);
    console.log('suma ' + (a + b + c));
    console.log('resta ' + (a - b - c));
    console.log('multiplicacion ' + (a * b * c));
    console.log('division ' + (a / b / c));


    for ( let i = 2; i <=10; i++) {
        console.log('numero ' + i);}  
        