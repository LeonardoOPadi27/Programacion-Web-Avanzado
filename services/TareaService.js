const fs = require("fs");
const path = require("path");
const Tarea = require("../models/Tarea");

const filePath = path.join(__dirname, "../data/tareas.json");

class TareaService {

    leerDatos() {
        if (!fs.existsSync(filePath)) return [];
        const data = fs.readFileSync(filePath);
        return JSON.parse(data);
    }

    guardarDatos(tareas) {
        fs.writeFileSync(filePath, JSON.stringify(tareas, null, 2));
    }

    agregar(titulo, descripcion, categoria) {
        let tareas = this.leerDatos();

        const id = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;

        const nueva = new Tarea(id, titulo, descripcion, categoria);
        tareas.push(nueva);

        this.guardarDatos(tareas);
        console.log("Tarea agregada");
    }

    listar() {
        const tareas = this.leerDatos();

        console.log("\n LISTA DE TAREAS");
        tareas.forEach(t => {
            console.log(`${t.id}. ${t.titulo} [${t.estado}] - ${t.categoria}`);
        });
    }

    completar(id) {
        let tareas = this.leerDatos();

        tareas = tareas.map(t => {
            if (t.id == id) {
                t.estado = "completado";
            }
            return t;
        });

        this.guardarDatos(tareas);
        console.log("✔ Tarea completada");
    }

    filtrarPorCategoria(categoria) {
        const tareas = this.leerDatos();
        const filtradas = tareas.filter(t => t.categoria === categoria);

        console.log(`\n ${categoria}`);
        filtradas.forEach(t => {
            console.log(`${t.id}. ${t.titulo} [${t.estado}]`);
        });
    }
}

module.exports = new TareaService();