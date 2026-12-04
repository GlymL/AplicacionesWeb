const btns_cancelar = document.querySelectorAll(".cancelar");

btns_cancelar.forEach( async (btn) => {
    btn.onclick = async (e) => {
        const id_usuario = btn.dataset.id_usuario;
        const id_curso = btn.dataset.id_curso;
    
        try {
            const response = await fetch("/api/administracion/matriculas", {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify( { id_usuario, id_curso } )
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
});