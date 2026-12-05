const btns_cancelar = document.querySelectorAll(".cancelar");

btns_cancelar.forEach( async (cancelar) => {
    cancelar.onclick = async (e) => {
        const id_curso = cancelar.dataset.id_curso;
        
        try {
            const response = await fetch("/api/cursos/", {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify( { id_curso } )
            });

            const json = await response.json();

            if(response.ok){
                location.reload();
                return;
            }

            console.log(json.error);
        }catch (error){
            console.log(error.message);
        }
    }
})