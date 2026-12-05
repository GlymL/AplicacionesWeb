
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


const btns_incribirse = document.querySelectorAll(".btn-cancelar");

btns_incribirse.forEach( (btn_cancelar) => {
    btn_cancelar.onclick = async (e) => {
        const id = e.target.dataset.id_curso;
        try {
            const response = await fetch(`/api/matriculas`, {
                method: 'PUT',
                credentials: "include",
                headers: { 'Content-Type': 'application/json' },
                body:JSON.stringify({ id_curso: id })
            });

            const json = await response.json();

            if(response.ok){
                console.log(json.mensaje);
                location.reload();
                return;
            }

            console.log(json.error);
        } catch (error) {
            console.error("Error:", error.message);
        }
    }
} )

const btns_reactivar = document.querySelectorAll(".btn-reactivar");

btns_reactivar.forEach( (btn_reactivar) => {
    btn_reactivar.onclick = async (e) => {
        const id = e.target.dataset.id_curso;
        try {
            const response = await fetch(`/api/matriculas`, {
                method: 'POST',
                credentials: "include",
                headers: { 'Content-Type': 'application/json' },
                body:JSON.stringify({ id_curso: id })
            });

            const json = await response.json();

            if(response.ok){
                console.log(json.mensaje);
                location.reload();
                return;
            }

            console.log(json.error);
        } catch (error) {
            console.error("Error:", error.message);
        }
    }
} )

