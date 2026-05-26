import type { IPersona } from "../interfaces/IPersona.js";

export class Profesor implements IPersona<string> {
    constructor(
       public nombre: string,
       public apellido: string,
       public fechaNacimiento: string,
       public telefono: number,
       public ciudad: string,
       public correo: string,
       public materia: string
    ) { }
    presentarse(): void {
        console.log(`Soy el profesor y dicto la materia de ${this.materia}.`);
    }
}
