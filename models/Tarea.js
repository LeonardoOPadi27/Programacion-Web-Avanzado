class Tarea {
    constructor(id, titulo, descripcion, categoria, estado = "pendiente") {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.categoria = categoria;
        this.estado = estado;
    }
}

module.exports = Tarea;