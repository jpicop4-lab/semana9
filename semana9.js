let valores = [10,20,30,40,50,60,7,72,8,946,12,3]
console.log(valores.filter(num => num > 30));
console.log(valores.map(num => num *2 ));

//objeto
let balon = {
    'forma': 'esferica', 
    'color': 'blanco', 
    'tamaño': 'pequeño'
}

let libro = {
    'titulo': 'El Quijote', 
    'autor': 'Miguel de la Cerveza', 
    'tamaño': 'pequeño'
}

let ordenador = {
    'marca': 'Asus', 
    'procesador': 'ryzen 7', 
    'RAM': '16GB',
    'Capacidad': '1T'
}

//representar laboratorio de compu
pc1 = {
    'marca' : 'Lenovo',
    'componentes': 
    [
        'mouse',
        'teclado',
        'monitor',
        'cpu'
    ],
    'SO': 'Windows11Pro'
}
silla1 = {
    "material": 'metalico',
    'color' : 'azul',
    'altura': 0.8
}
silla3 = {
    "material": 'metalico',
    'color' : 'azul',
    'altura': 0.8
}
silla2 = {
    "material": 'metalico',
    'color' : 'azul',
    'altura': 0.8
}
console.log(Object.values(silla1))
console.log(Object.keys(silla1))


//contructores
function Pc (marca,SO,color){
    this.marca = marca;                     //this (crear un objeto)
    this.componentes = ['mouse','teclado','monitor','cpu'];
    this.SO = SO;
    this.Tieneprocesador = true;
    this.color = color;
}

pc2 = new Pc('lenovo','Windows11','negro')
console.log(pc2)
pc3 = new Pc('HP','Linux','Azul')
console.log(pc3.color)

function Celular (marca,modelo,color,material,capacidad,valor,pxcamara){
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
    this.material = material;
    this.capacidad = capacidad;
    this.valor = valor;
    this.tactil = true;
    this.camara = true;
    this.pxcamara = pxcamara
}

celular1 = new Celular ('iphone', '13', 'azulmedianoche', 'alumino', 128 , 350, 48)
console.log(celular1)


function LapizGrafito () {
    this.nombre = 'lapiz'
    this.marca = 'Norma'
    this.longitud = 0.15
    this.color = 'amarillo'
}

lapiz1 = new LapizGrafito ()
lapiz2 = new LapizGrafito ()
lapiz3 = new LapizGrafito ()
lapiz4 = new LapizGrafito ()
lapiz5 = new LapizGrafito ()
console.log(lapiz1)

let caja = []
for(let i = 1 ; i < 6; i++)
    caja.push(`lapiz ${i}`)
console.log(caja)

caja = ['lapiz1','lapiz2','lapiz3','lapiz4','lapiz5','lapiz6','lapiz7','lapiz8'] 
const verificarProducto = (arreglo) => {
    if(arreglo.length > 10){
        return `Disponible a la venta`
    }else{
        return `No dispobile a la venta`
    }
}


