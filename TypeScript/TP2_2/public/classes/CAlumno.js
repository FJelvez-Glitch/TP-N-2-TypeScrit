export class Alumno {
    nombre;
    apellido;
    fechaNacimiento;
    telefono;
    ciudad;
    correo;
    carrera;
    constructor(nombre, apellido, fechaNacimiento, telefono, ciudad, correo, carrera) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.telefono = telefono;
        this.ciudad = ciudad;
        this.correo = correo;
        this.carrera = carrera;
    }
    presentarse() {
        console.log(`Hola, mi nombre es ${this.nombre} y mi apellido es ${this.apellido} y estudio ${this.carrera}.`);
    }
}
//# sourceMappingURL=CAlumno.js.map