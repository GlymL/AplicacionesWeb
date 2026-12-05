document.addEventListener("DOMContentLoaded", () => {
    // Ajusta este prefijo si tu router de la API está montado en otra ruta (ej. "/cursos")
    const API_BASE_URL = "/api/cursos";

    const form = document.getElementById("form-curso");
    const alerta = document.getElementById("alerta-formulario");
    const btnGuardar = document.getElementById("btn-guardar");

    const selectAula = document.getElementById("id_aula");
    const inputPlazas = document.getElementById("plazas");
    const inputFechaInicio = document.getElementById("fecha_inicio");
    const inputFechaFin = document.getElementById("fecha_fin");

    const cursoId = form.dataset.cursoId; // Vacío si es crear, con ID si es modificar
    const matriculados = Number(form.dataset.matriculados) || 0;

    // Mostrar alertas Bootstrap en el formulario
    const mostrarAlerta = (mensaje, tipo = "danger") => {
        alerta.className = `alert alert-${tipo} mb-3`;
        alerta.textContent = mensaje;
        alerta.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    // Ajustar límite máximo de plazas según la capacidad del aula seleccionada
    const actualizarLimitePlazas = () => {
        const opcionSeleccionada = selectAula.options[selectAula.selectedIndex];
        if (!opcionSeleccionada || !opcionSeleccionada.dataset.capacidad) return;

        const capacidadAula = Number(opcionSeleccionada.dataset.capacidad);
        inputPlazas.max = capacidadAula;

        if (Number(inputPlazas.value) > capacidadAula) {
            inputPlazas.value = capacidadAula;
        }
    };

    // Sincronizar fecha mínima de fin con la fecha de inicio
    const actualizarMinFechaFin = () => {
        if (inputFechaInicio.value) {
            inputFechaFin.min = inputFechaInicio.value;
        }
    };

    selectAula.addEventListener("change", actualizarLimitePlazas);
    inputFechaInicio.addEventListener("change", actualizarMinFechaFin);

    // Ejecutar al cargar por si estamos en modo edición
    actualizarLimitePlazas();
    actualizarMinFechaFin();

    // Envío del formulario mediante fetch (POST para crear, PUT para modificar)
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        alerta.classList.add("d-none");

        // Validaciones previas en cliente
        if (new Date(inputFechaFin.value) < new Date(inputFechaInicio.value)) {
            mostrarAlerta("La fecha de fin no puede ser anterior a la fecha de inicio.");
            return;
        }

        const plazas = Number(inputPlazas.value);
        if (plazas < matriculados) {
            mostrarAlerta(`Las plazas no pueden ser inferiores a los alumnos ya matriculados (${matriculados}).`);
            return;
        }

        const opcionAula = selectAula.options[selectAula.selectedIndex];
        const capacidadAula = opcionAula?.dataset.capacidad ? Number(opcionAula.dataset.capacidad) : null;
        if (capacidadAula !== null && plazas > capacidadAula) {
            mostrarAlerta(`Las plazas (${plazas}) superan la capacidad máxima del aula seleccionada (${capacidadAula}).`);
            return;
        }

        // Preparar FormData (incluye automáticamente el archivo 'img' y todos los campos)
        const formData = new FormData(form);
        const esEdicion = Boolean(cursoId);
        const url = esEdicion ? `${API_BASE_URL}/${cursoId}` : `${API_BASE_URL}/`;
        const method = esEdicion ? "PUT" : "POST";

        btnGuardar.disabled = true;
        const textoOriginal = btnGuardar.textContent;
        btnGuardar.textContent = "Guardando...";

        try {
            const response = await fetch(url, {
                method,
                body: formData
            });

            const data = await response.json();

            if (!response.ok || !data.ok) {
                mostrarAlerta(data.error || "Error al procesar el curso.");
                btnGuardar.disabled = false;
                btnGuardar.textContent = textoOriginal;
                return;
            }

            mostrarAlerta(data.mensaje || "Operación realizada correctamente.", "success");

            setTimeout(() => {
                window.location.href = "/administracion";
            }, 1000);

        } catch (error) {
            console.error("Error de red:", error);
            mostrarAlerta("Error de conexión con el servidor.");
            btnGuardar.disabled = false;
            btnGuardar.textContent = textoOriginal;
        }
    });
});