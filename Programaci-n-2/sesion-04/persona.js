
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


//para poder usar nuestra clase debemos instanciar o crear el objeto apartir de la clase 
const persona1 = new Persona ("panchito", 17);
const persona2 = new Persona ("pepita", 35);

//para que ejecute el metodo deseado se escribe el nombre del objeto, se agrega punto y seguido
//el comportamiento o accion que se desea ejecutar: 

 persona1.saludar();

 persona2.saludar();