let search = document.querySelector("#search");
let form = document.querySelector("#buscar");
let timeoutId;


search.addEventListener( "keyup" , async (e) => {
    e.preventDefault();
    clearTimeout(timeoutId);

    timeoutId = setTimeout(async () => {
        let url = "/api/aulas";

        if (search.value.length >= 2) {
            url += "?search=" + encodeURIComponent(search.value);
        } else if (search.value.length != 0) {
            return;
        }

        try {
            const response = await fetch(url);
            const json = await response.json();

            if (response.ok) {
                printAulas(json.aulas);
            } else {
                console.log(json.error);
            }
        } catch (error) {
            console.log(error.message);
        }
    }, 400);
});

function crearGUIaula(aula) {
    return `
        <div class="card" data-id="${aula.id_aula}">
            <div class="interior">
                <h3>${aula.nombre}</h3>
                <p>Edificio: ${aula.edificio}</p>
                <p>Planta: ${aula.planta}</p>
                <p>Capacidad: ${aula.capacidad}</p>
                <p>Equipamiento: ${aula.equipamiento}</p>
                <p>Estado: ${aula.estado}</p>
            </div>
        </div>
    `;
}

function printAulas(aulas) {
    let target = document.querySelector(".listaAulas");
    target.innerHTML = aulas.map(crearGUIaula).join("");
}