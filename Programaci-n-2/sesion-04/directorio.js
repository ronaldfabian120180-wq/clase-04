
//definir el nombre de la calse. debe ir en mayuscula.
class Persona {

    //2 - definir el constructor 
    constructor(nombre, edad) {
        
        //definimos las propiedades de la clase 
         this.profesion =" estudiante";
         this.edad = edad;
         this.nombre = nombre;
    }

    //3 - definir los metodos: 
    saludar (){
        console.log("Hola a todos!!! Mi nombre es " + this.nombre + " Mi edad es " + this.edad
         + " años y mi profesion es" + this.profesion
         );
    }
 }

//creacion del array (arreglo) de personas "directorio"

//se define como cualquier variable o costante 
const directorio = [
    new Persona ("Ana", 25),
    new Persona ("Lolita", 84),
    new Persona ("Enrique iglesias", 52)
];

//console.log(directorio);

//recorrer el arreglo y llamar almetodo de persona (saludar) se hace a pie 

/*
directorio[0].saludar();
directorio[1].saludar();
directorio[2].saludar();
*/

//recorrido del array con un ciclo for of 

for (const persona of directorio) {
    persona.saludar()
}
