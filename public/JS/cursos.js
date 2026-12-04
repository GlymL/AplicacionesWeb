let search = document.querySelector("#search");
let timeoutId;

search.addEventListener( "keyup" , async (e) => {
    e.preventDefault();

    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(async () => {
        let url = "/api/cursos";
        if(search.value.length >= 2){
            url += "?search=" + search.value;
        }else if(search.value.length != 0){
            return;
        }
        try {
                const response = await fetch(url, {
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
    }, 400);
    
});

function crearGUICurso(curso){

    let html = `
        <div class="card" data-id="` + curso.id_curso + `">
            <img src="` + curso.imagen + `" alt="Curso `+ curso.id_curso + ` ">
            <div class="interior">
                <h3>` + curso.curso_nombre + `</h3>
                <p class="badge horario">Horario: ` + curso.horario + `</p>
                <p class="badge fechas">Duración: ` + curso.fecha_inicio + ` al ` + curso.fecha_fin + `</p>
                <p class="description">` + curso.descripcion + `</p>
                <div class="plazas">
                            <svg width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                <path d="M320 80C377.4 80 424 126.6 424 184C424 241.4 377.4 288 320 288C262.6 288 216 241.4 216 184C216 126.6 262.6 80 320 80zM96 152C135.8 152 168 184.2 168 224C168 263.8 135.8 296 96 296C56.2 296 24 263.8 24 224C24 184.2 56.2 152 96 152zM0 480C0 409.3 57.3 352 128 352C140.8 352 153.2 353.9 164.9 357.4C132 394.2 112 442.8 112 496L112 512C112 523.4 114.4 534.2 118.7 544L32 544C14.3 544 0 529.7 0 512L0 480zM521.3 544C525.6 534.2 528 523.4 528 512L528 496C528 442.8 508 394.2 475.1 357.4C486.8 353.9 499.2 352 512 352C582.7 352 640 409.3 640 480L640 512C640 529.7 625.7 544 608 544L521.3 544zM472 224C472 184.2 504.2 152 544 152C583.8 152 616 184.2 616 224C616 263.8 583.8 296 544 296C504.2 296 472 263.8 472 224zM160 496C160 407.6 231.6 336 320 336C408.4 336 480 407.6 480 496L480 512C480 529.7 465.7 544 448 544L192 544C174.3 544 160 529.7 160 512L160 496z"/>
                            </svg>
                            <p>` + curso.num_matriculas + `/` + curso.plazas + `</p>
                        </div>
                        <div class="aula">
                            <svg width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                <path d="M335.9 84.2C326.1 78.6 314 78.6 304.1 84.2L80.1 212.2C67.5 219.4 61.3 234.2 65 248.2C68.7 262.2 81.5 272 96 272L128 272L128 480L128 480L76.8 518.4C68.7 524.4 64 533.9 64 544C64 561.7 78.3 576 96 576L544 576C561.7 576 576 561.7 576 544C576 533.9 571.3 524.4 563.2 518.4L512 480L512 272L544 272C558.5 272 571.2 262.2 574.9 248.2C578.6 234.2 572.4 219.4 559.8 212.2L335.8 84.2zM464 272L464 480L400 480L400 272L464 272zM352 272L352 480L288 480L288 272L352 272zM240 272L240 480L176 480L176 272L240 272zM320 160C337.7 160 352 174.3 352 192C352 209.7 337.7 224 320 224C302.3 224 288 209.7 288 192C288 174.3 302.3 160 320 160z"/>
                            </svg>
                            <p>
                                ` + curso.aula_nombre + `, ` + curso.edificio + `, planta ` + curso.planta + `
                            </p>
                        </div>
                <a class="btn btn-primary fw-bold" href="/cursos/` + curso.id_curso + `" > Ver detalles </a>
                <button class="btn btn-success fw-bold btn-inscribirse" data-id="` + curso.id_curso + `"> Inscribirse al curso</button>
            </div>
        </div>
    `;

    return html;

}


function printCursos(cursos){

    let target = document.querySelector(".listaCursos");
    target.innerHTML = "";

    if(cursos.length <= 0){
        target.innerHTML = "<p class='flex-grow-1 text-center'>No hay ningún curso con ese nombre.</p>"
        return;
    }

    cursos.forEach((c) => {
        target.innerHTML += crearGUICurso(c)
    });

}

const btns_incribirse = document.querySelectorAll(".btn-inscribirse");

btns_incribirse.forEach( (btn_detalle) => {
    btn_detalle.onclick = async (e) => {
        const id = e.target.dataset.id;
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
                return;
            }

            console.log(json.error);
        } catch (error) {
            console.error("Error:", error.message);
        }
    }
} )
