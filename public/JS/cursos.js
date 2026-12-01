let search = document.querySelector("#search");
let timeoutId;

search.addEventListener( "keyup" , async (e) => {
    e.preventDefault();

    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(async () => {
        if(search.value.length >= 2){
            try {
                const response = await fetch("/api/cursos?search=" + search.value, {
                    method: "GET",
                    headers: { "Content-type": "application/json" }
                });

                const json = await response.json();
                console.log(json);

                if(response.ok) {
                    printCursos(json.cursos);
                }

                console.log(json.error);
            }catch (error) {
                console.log(error.message);
            }
        }
    }, 400);
    
});

function crearGUICurso(curso){

    let html = `
        <div class="card" data-id="` + curso.id_curso + `">
            <h3>` + curso.nombre + `</h3>
            <p>` + curso.descripcion + `</p>
            <p>Horario: ` + curso.horario + `</p>
            <p>Fecha de inicio: ` + curso.fecha_inicio + `</p>
            <p>Fecha de fin: ` + curso.fecha_fin + `</p>
            <p>Plazas: ` + curso.plazas + `</p>
            <p>En el aula: ` + curso.id_aula + `</p>
            <p>Estado: ` + curso.estado + `</p>
            <img src="` + curso.imagen + `" alt="Curso `+ curso.id_curso + ` ">
            <button class="btn-curso" data-id="` + curso.id_curso + `"> Inscribirse al curso</button>
        </div>
    `;

    return html;

}


function printCursos(cursos){

    let target = document.querySelector(".listaCursos");
    target.innerHTML = "";

    cursos.forEach((c) => {
        target.innerHTML += crearGUICurso(c)
    });

}

const btn_reiniciar = document.querySelector("#btn_reiniciar");

btn_reiniciar.onclick = async e => {
    e.preventDefault();

    try{
        const response = await fetch("/api/cursos", {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        });

        const data = await response.json();

        if(response.ok){
            printCursos(data);
            return;
        }

        console.error("Error: ", cursos.error)
    }catch (error){
        console.log(error.message);
    }
}

document.addEventListener("click", async (event) => {

    if (event.target.classList.contains("btn-curso")) {

        const id = event.target.dataset.id;
            try {
                const response = await fetch(`/api/matriculas`, {
                method: 'POST',
                credentials: "include",
                headers: { 'Content-Type': 'application/json' },
                body:JSON.stringify({
                    id_curso: id,
                })
            });

            const data = await response.json();

            console.log(data);

        } catch (error) {
            console.error("Error:", error);
        }
    }

});