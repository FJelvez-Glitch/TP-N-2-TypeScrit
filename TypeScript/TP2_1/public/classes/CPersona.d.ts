import type { IPersona } from "../interfaces/IPersona.js";
export declare class Persona implements IPersona<string> {
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    telefono: number;
    ciudad: string;
    correo: string;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, telefono: number, ciudad: string, correo: string);
    presentarse(): void;
}
//# sourceMappingURL=CPersona.d.ts.map