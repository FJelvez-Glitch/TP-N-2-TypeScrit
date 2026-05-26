import type { IPersona } from "../interfaces/IPersona.js";

export class Persona implements IPersona<string> {
    constructor(
       public nombre: string,
       public apellido: string,
       public fechaNacimiento: string,
       public telefono: number,
       public ciudad: string,
       public correo: string
    ) { }
    presentarse(): void {
        console.log(`Hola, mi nombre es ${this.nombre} y mi apellido es ${this.apellido} y nací el ${this.fechaNacimiento}.`);
    }
}
