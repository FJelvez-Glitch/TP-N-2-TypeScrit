import type { IPersona } from "../interfaces/IPersona.js";

export class Alumno implements IPersona<string> {
    constructor(
       public nombre: string,
       public apellido: string,
       public fechaNacimiento: string,
       public telefono: number,
       public ciudad: string,
       public correo: string,
       public carrera: string
    ) { }
    presentarse(): void {
        console.log(`Hola, mi nombre es ${this.nombre} y mi apellido es ${this.apellido} y estudio ${this.carrera}.`);
    }
}