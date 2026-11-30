printMatriculas(matriculas);

function crearGUIMatricula(matricula){

    let html = `
        <div class="card" data-id="` + matricula.id_matricula + `">
            <h3>` + matricula.nombre_curso + `</h3>
            <p> Fecha de matriculacion: ` + matricula.fecha_matricula + `</p>
            <p> Nombre del docente: ` + matricula.nombre_docente + `</p>
            <p> Estado: ` + matricula.estado + `</p>
            <button class="btn-matricula" data-id="` + matricula.id_matricula + `"> Darse de baja</button>
        </div>
    `;

    return html;
}


function printMatriculas(matriculas){

    let target = document.querySelector(".listaMatriculas");
    target.innerHTML = "";

    matriculas.forEach((c) => {
        target.innerHTML += crearGUIMatricula(c)
    });

}

document.addEventListener("click", async (event) => {

    if (event.target.classList.contains("btn-matricula")) {

        const id = event.target.dataset.id;
            try {
                const response = await fetch(`/api/matriculas`, {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body:JSON.stringify({
                        id_matricula: id,
                    })
                });
                if (!response.ok) {
                    throw new Error(`Error ${response.status}`);
                }
                console.log("Recargado!");
                window.location.reload();

            } catch (error) {
                console.error("Error:", error);
            }
        }

});