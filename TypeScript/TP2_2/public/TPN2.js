import { Profesor } from './classes/CProfesor.js';
import { Alumno } from './classes/CAlumno.js';
const profesor = new Profesor("Maria", "Gomez", "1995-05-15", 9876543210, "General Roca", "maria.gomez@example.com", "Matemáticas");
profesor.presentarse();
console.log(profesor);
const alumno = new Alumno("Juan", "Perez", "2000-10-20", 1234567890, "Neuquen", "juan.perez@example.com", "Ingeniería en Computación");
alumno.presentarse();
console.log(alumno);
//# sourceMappingURL=TPN2.js.map