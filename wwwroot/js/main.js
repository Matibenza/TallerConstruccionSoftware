// =========================================================
// DOM READY
// =========================================================
document.addEventListener("DOMContentLoaded", () => {

    cargarAlumnos(); // carga por defecto

    // Tabs
    document.querySelectorAll("#tabs a").forEach(tab => {
        tab.addEventListener("click", e => {
            e.preventDefault();
            const target = e.currentTarget.getAttribute("href").replace("#", "");
            if (target === "alumnos") cargarAlumnos();
            if (target === "cursos") cargarCursos();
            if (target === "inscripciones") cargarInscripciones();
        });
    });

    // =========================================================
    // Evento para abrir modal de inscripción y cargar selects
    // =========================================================
    const modalInscripcionEl = document.getElementById("modalInscripcion");
    if (modalInscripcionEl) {
        modalInscripcionEl.addEventListener("show.bs.modal", async () => {
            console.log("Cargando selects del modal...");
            await cargarSelectsInscripcion();
        });
    }

    // =========================================================
    // Guardar alumno nuevo
    // =========================================================
    const btnGuardarAlumno = document.getElementById("btnGuardarAlumno");
    if (btnGuardarAlumno) {
        btnGuardarAlumno.addEventListener("click", async () => {

            const nombre = document.getElementById("nombre").value.trim();
            const apellido = document.getElementById("apellido").value.trim();
            const email = document.getElementById("email").value.trim();

            if (!nombre || !apellido || !email)
                return alert("Completá todos los campos.");

            const nuevoAlumno = { nombre, apellido, email };

            const res = await fetch("/api/alumnos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nuevoAlumno)
            });

            if (res.ok) {
                bootstrap.Modal.getInstance(document.getElementById("modalAlumno")).hide();
                document.getElementById("formAlumno").reset();
                cargarAlumnos();
            } else {
                alert("Error al agregar alumno.");
            }
        });
    }

    // =========================================================
    // Guardar alumno editado
    // =========================================================
    const btnGuardarCambios = document.getElementById("btnGuardarCambios");
    if (btnGuardarCambios) {
        btnGuardarCambios.addEventListener("click", async () => {

            const id = document.getElementById("editId").value;
            const nombre = document.getElementById("editNombre").value.trim();
            const apellido = document.getElementById("editApellido").value.trim();
            const email = document.getElementById("editEmail").value.trim();

            if (!nombre || !apellido || !email)
                return alert("Completá todos los campos.");

            const alumnoEditado = { id, nombre, apellido, email };

            const res = await fetch(`/api/alumnos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(alumnoEditado)
            });

            if (res.ok) {
                bootstrap.Modal.getInstance(document.getElementById("modalEditarAlumno")).hide();
                cargarAlumnos();
            } else {
                alert("No se pudo actualizar el alumno.");
            }
        });
    }

    // =========================================================
    // Guardar INSCRIPCIÓN
    // =========================================================
    const btnGuardarInscripcion = document.getElementById("btnGuardarInscripcion");
    if (btnGuardarInscripcion) {
        btnGuardarInscripcion.addEventListener("click", async () => {

            const idAlumno = document.getElementById("selectAlumno").value;
            const idCurso = document.getElementById("selectCurso").value;

            const inscripcion = {
                idAlumno,
                idCurso,
                fecha: new Date().toISOString()
            };

            const res = await fetch("/api/inscripciones", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(inscripcion)
            });

            if (res.status === 201 || res.status === 200) {
                bootstrap.Modal.getInstance(document.getElementById("modalInscripcion")).hide();
                cargarInscripciones();
            } else {
                alert("Error al guardar inscripción");
            }
        });
    }

    // =========================================================
    // Guardar CURSO
    // =========================================================
    const btnGuardarCurso = document.getElementById("btnGuardarCurso");
    if (btnGuardarCurso) {
        btnGuardarCurso.addEventListener("click", async () => {
            const nombre = document.getElementById("cursoNombre").value.trim();
            const descripcion = document.getElementById("cursoDescripcion").value.trim();

            if (!nombre || !descripcion)
                return alert("Completar todos los campos");

            const curso = { nombre, descripcion };

            const res = await fetch("/api/cursos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(curso)
            });

            if (res.status === 201) {
                bootstrap.Modal.getInstance(document.getElementById("modalCurso")).hide();
                cargarCursos();
            } else {
                alert("Error al agregar curso");
            }
        });
    }

    // =========================================================
    // Guardar edición de curso
    // =========================================================
    const btnGuardarEdicionCurso = document.getElementById("btnGuardarEdicionCurso");
    if (btnGuardarEdicionCurso) {
        btnGuardarEdicionCurso.addEventListener("click", async () => {

            const id = document.getElementById("editCursoId").value;
            const nombre = document.getElementById("editCursoNombre").value.trim();
            const descripcion = document.getElementById("editCursoDescripcion").value.trim();

            const curso = { id, nombre, descripcion };

            const res = await fetch(`/api/cursos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(curso)
            });

            if (res.status === 204) {
                bootstrap.Modal.getInstance(document.getElementById("modalEditarCurso")).hide();
                cargarCursos();
            } else {
                alert("Error al editar curso");
            }
        });
    }

}); // fin DOMContentLoaded


// =========================================================
// FUNCIONES
// =========================================================

async function cargarAlumnos() {
    const cont = document.getElementById("tablaAlumnos");
    cont.innerHTML = `<p class="text-center mt-3">Cargando alumnos...</p>`;

    const res = await fetch("/api/alumnos");
    const datos = await res.json();

    if (!datos.length) {
        cont.innerHTML = `<p class="text-center text-muted">No hay alumnos cargados.</p>`;
        return;
    }

    let html = `
        <table class="table table-hover">
            <thead>
                <tr>
                    <th>id</th>
                    <th>nombre</th>
                    <th>apellido</th>
                    <th>email</th>
                    <th style="width: 100px;">acciones</th>
                </tr>
            </thead>
            <tbody>`;

    datos.forEach(a => {
        const id = a.id ?? a.Id;
        const nombre = a.nombre ?? a.Nombre;
        const apellido = a.apellido ?? a.Apellido;
        const email = a.email ?? a.Email;

        html += `
            <tr class="fila-alumno">
                <td>${id}</td>
                <td>${nombre}</td>
                <td>${apellido}</td>
                <td>${email}</td>
                <td>
                    <button class="btn btn-danger btn-sm btn-eliminar" data-id="${id}">❌</button>
                </td>
            </tr>`;
    });

    html += "</tbody></table>";
    cont.innerHTML = html;

    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", async e => {
            e.stopPropagation();
            const id = btn.dataset.id;

            if (!confirm("¿Eliminar alumno?")) return;

            const res = await fetch(`/api/alumnos/${id}`, { method: "DELETE" });
            if (res.ok) cargarAlumnos();
            else alert("Error al eliminar.");
        });
    });

    document.querySelectorAll(".fila-alumno").forEach(fila => {
        fila.style.cursor = "pointer";
        fila.addEventListener("click", e => {
            if (e.target.closest("button")) return;

            const cel = fila.querySelectorAll("td");
            document.getElementById("editId").value = cel[0].innerText;
            document.getElementById("editNombre").value = cel[1].innerText;
            document.getElementById("editApellido").value = cel[2].innerText;
            document.getElementById("editEmail").value = cel[3].innerText;

            new bootstrap.Modal(document.getElementById("modalEditarAlumno")).show();
        });
    });
}

async function cargarCursos() {
    const cont = document.getElementById("cursos");
    cont.innerHTML = `<p class="text-center mt-3">Cargando cursos...</p>`;

    const res = await fetch("/api/cursos");
    const cursos = await res.json();

    if (!cursos.length) {
        cont.innerHTML = `
            <div class="d-flex justify-content-between mb-3">
                <h4>Lista de cursos</h4>
                <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#modalCurso">Agregar curso</button>
            </div>
            <p>No hay cursos cargados.</p>`;
        return;
    }

    let html = `
        <div class="d-flex justify-content-between mb-3">
            <h4>Lista de cursos</h4>
            <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#modalCurso">Agregar curso</button>
        </div>

        <table class="table table-hover">
            <thead>
                <tr><th>Id</th><th>Nombre</th><th>Descripción</th><th>Acciones</th></tr>
            </thead>
            <tbody>`;

    cursos.forEach(c => {
        html += `
            <tr class="fila-curso">
                <td>${c.id}</td>
                <td>${c.nombre}</td>
                <td>${c.descripcion}</td>
                <td>
                    <button class="btn btn-danger btn-sm btnEliminarCurso" data-id="${c.id}">❌</button>
                </td>
            </tr>`;
    });

    html += "</tbody></table>";
    cont.innerHTML = html;

    document.querySelectorAll(".btnEliminarCurso").forEach(btn => {
        btn.addEventListener("click", async e => {
            e.stopPropagation();
            if (!confirm("¿Eliminar curso?")) return;

            const id = btn.dataset.id;
            const res = await fetch(`/api/cursos/${id}`, { method: "DELETE" });

            if (res.status === 204) cargarCursos();
            else alert("Error al eliminar curso");
        });
    });

    document.querySelectorAll(".fila-curso").forEach(fila => {
        fila.addEventListener("click", e => {
            if (e.target.closest("button")) return;

            const cel = fila.querySelectorAll("td");

            document.getElementById("editCursoId").value = cel[0].innerText;
            document.getElementById("editCursoNombre").value = cel[1].innerText;
            document.getElementById("editCursoDescripcion").value = cel[2].innerText;

            new bootstrap.Modal(document.getElementById("modalEditarCurso")).show();
        });
    });
}

async function cargarInscripciones() {

    const cont = document.getElementById("inscripciones");
    cont.innerHTML = `<p class="text-center mt-3">Cargando inscripciones...</p>`;

    const res = await fetch("/api/inscripciones");
    const datos = await res.json();

    let html = `
        <div class="d-flex justify-content-between mb-3">
            <h4>Inscripciones</h4>
            <button class="btn btn-success"
                    data-bs-toggle="modal"
                    data-bs-target="#modalInscripcion">
                Agregar
            </button>
        </div>
    `;

    if (!datos.length) {
        cont.innerHTML = html + `<p class="text-muted">No hay inscripciones cargadas.</p>`;
        return;
    }

    html += `
        <table class="table table-hover">
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Alumno</th>
                    <th>Curso</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    datos.forEach(i => {
        const alumnoTexto = i.alumno ?? i.Alumno;
        const cursoTexto = i.curso ?? i.Curso;

        html += `
            <tr>
                <td>${i.fecha}</td>
                <td>${alumnoTexto}</td>
                <td>${cursoTexto}</td>
                <td>
                    <button class="btn btn-danger btn-sm btnEliminarInscripcion" data-id="${i.id}">
                        ❌
                    </button>
                </td>
            </tr>
        `;
    });

    html += "</tbody></table>";
    cont.innerHTML = html;

    document.querySelectorAll(".btnEliminarInscripcion").forEach(btn => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;

            if (!confirm("¿Eliminar inscripción?")) return;

            const res = await fetch(`/api/inscripciones/${id}`, { method: "DELETE" });

            if (res.status === 204) cargarInscripciones();
            else alert("Error al eliminar inscripción");
        });
    });
}

async function cargarSelectsInscripcion() {
    const selAlumno = document.getElementById("selectAlumno");
    const selCurso = document.getElementById("selectCurso");

    selAlumno.innerHTML = "<option>Cargando...</option>";
    selCurso.innerHTML = "<option>Cargando...</option>";

    const alumnos = await (await fetch("/api/alumnos")).json();
    const cursos = await (await fetch("/api/cursos")).json();

    selAlumno.innerHTML = alumnos.map(a =>
        `<option value="${a.id}">${a.nombre} ${a.apellido}</option>`
    ).join("");

    selCurso.innerHTML = cursos.map(c =>
        `<option value="${c.id}">${c.nombre}</option>`
    ).join("");
}
