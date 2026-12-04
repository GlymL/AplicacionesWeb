let search = document.querySelector("#search");
let timeoutId;

let form = document.querySelector("#buscar");

search.addEventListener( "keyup" , async (e) => {
    e.preventDefault();

    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(async () => {
        let url = "/api/docentes";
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

                console.log(json.docentes);
                if(response.ok) {
                    printDocentes(json.docentes);
                }

                console.log(json.error);
            }catch (error) {
                console.log(error.message);
            }
    }, 400);
    
});


function crearGUIdocente(docente){

    let html = `
        <div class="card" data-id="` + docente.id_docente + `">
                <img src="` + docente.foto + `" alt="Docente `+ docente.id_docente + ` ">
                <div class="interior">
                    <h3>` + docente.nombre + `</h3>
                    <p>Especialidad: ` + docente.especialidad + `</p>
                    <p>Email: ` + docente.email + `</p>
                    <p>Telefono: ` + docente.telefono + `</p>
        </div>
    `;

    return html;

}


function printDocentes(docentes){

    let target = document.querySelector(".listaDocentes");
    target.innerHTML = "";

    docentes.forEach((c) => {
        target.innerHTML += crearGUIdocente(c)
    });

}