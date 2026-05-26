import type { IPersona } from "../interfaces/IPersona.js";
export declare class Profesor implements IPersona<string> {
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    telefono: number;
    ciudad: string;
    correo: string;
    materia: string;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, telefono: number, ciudad: string, correo: string, materia: string);
    presentarse(): void;
}
//# sourceMappingURL=CProfesor.d.ts.map