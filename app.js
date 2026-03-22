const readline = require("readline");
const tareaService = require("./services/TareaService");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu() {
    console.log("\n=== GESTOR DE TAREAs ===");
    console.log("1. Agregar tarea");
    console.log("2. Listar tareas");
    console.log("3. Marcar como completada");
    console.log("4. Listar por categoría");
    console.log("5. Salir");

    rl.question("Opción: ", (op) => {
        switch (op) {
            case "1":
                agregar();
                break;
            case "2":
                tareaService.listar();
                menu();
                break;
            case "3":
                completar();
                break;
            case "4":
                filtrar();
                break;
            case "5":
                rl.close();
                break;
            default:
                console.log("Opción inválida");
                menu();
        }
    });
}

function agregar() {
    rl.question("Título: ", titulo => {
        rl.question("Descripción: ", descripcion => {
            rl.question("Categoría (Estudio/Trabajo/Personal): ", categoria => {
                tareaService.agregar(titulo, descripcion, categoria);
                menu();
            });
        });
    });
}

function completar() {
    rl.question("ID: ", id => {
        tareaService.completar(id);
        menu();
    });
}

function filtrar() {
    rl.question("Categoría: ", cat => {
        tareaService.filtrarPorCategoria(cat);
        menu();
    });
}

menu();