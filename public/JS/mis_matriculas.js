printMatriculas(matriculas);

function crearGUIMatricula(matricula){

    let html = `
        <div class="card" data-id="` + matricula.id_matricula + `">
            <h3>` + matricula.nombre_curso + `</h3>
            <p> Fecha de matriculacion: ` + matricula.fecha_matricula + `</p>
            <p> Nombre del docente: ` + matricula.nombre_docente + `</p>
            <p> Estado: ` + matricula.estado + `</p>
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