export class Persona {
    nombre;
    apellido;
    fechaNacimiento;
    telefono;
    ciudad;
    correo;
    constructor(nombre, apellido, fechaNacimiento, telefono, ciudad, correo) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.telefono = telefono;
        this.ciudad = ciudad;
        this.correo = correo;
    }
    presentarse() {
        console.log(`Hola, mi nombre es ${this.nombre} y mi apellido es ${this.apellido} y nací el ${this.fechaNacimiento}.`);
    }
}
//# sourceMappingURL=CPersona.js.map