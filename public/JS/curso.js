
const btn_inscribirse = document.querySelector(".btn-inscribirse")
const target_message = document.querySelector(".mensaje")

if(btn_inscribirse != null)
    btn_inscribirse.onclick = async (e) => {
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
                location.reload();
                return;
            }

             target_message.innerHTML = message(json.error, "warning");
        } catch (error) {
            console.error("Error:", error.message);
        }
    }

const btn_cancelar = document.querySelector(".btn-cancelar")
if(btn_cancelar != null)
    btn_cancelar.onclick = async (e) => {
        const id = e.target.dataset.id;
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

             target_message.innerHTML = message(json.error, "warning");
        } catch (error) {
            console.error("Error:", error.message);
        }
    }


const btn_reactivar = document.querySelector(".btn-reactivar")

if(btn_reactivar != null)
    btn_reactivar.onclick = async (e) => {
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
                location.reload();
                return;
            }

            target_message.innerHTML = message(json.error, "warning");
        } catch (error) {
            console.error("Error:", error.message);
        }
    }

