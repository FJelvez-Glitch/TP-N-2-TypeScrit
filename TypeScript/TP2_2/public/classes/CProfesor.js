export class Profesor {
    nombre;
    apellido;
    fechaNacimiento;
    telefono;
    ciudad;
    correo;
    materia;
    constructor(nombre, apellido, fechaNacimiento, telefono, ciudad, correo, materia) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.telefono = telefono;
        this.ciudad = ciudad;
        this.correo = correo;
        this.materia = materia;
    }
    presentarse() {
        console.log(`Soy el profesor y dicto la materia de ${this.materia}.`);
    }
}
//# sourceMappingURL=CProfesor.js.map