import type { IPersona } from "../interfaces/IPersona.js";
export declare class Alumno implements IPersona<string> {
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    telefono: number;
    ciudad: string;
    correo: string;
    carrera: string;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, telefono: number, ciudad: string, correo: string, carrera: string);
    presentarse(): void;
}
//# sourceMappingURL=CAlumno.d.ts.map