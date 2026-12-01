const form = document.querySelector("#signup");
const target_message = document.querySelector("#message");

form.onsubmit = async e => {
    e.preventDefault();

    const nombre = document.querySelector("#nombre").value;
    const email = document.querySelector("#email").value;
    const pass = document.querySelector("#pass").value;
    const rep = document.querySelector("#rep").value;

    if(nombre.trim() == "" || email.trim() == "" || pass.trim() == "" || rep.trim() == ""){
        console.log("Poner mensaje de rellenar todos los campos!");
        return;
    }

    if(pass != rep){
        target_message.innerHTML = message("Las contraseñas no son iguales", "warning");
        return;
    }

    try {
        const response = await fetch("/signup", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify( { nombre: nombre, email: email, password: pass, repeat: rep } )
        });

        const json = await response.json();

        if(response.ok){
            console.log(json)
            window.location.href = json.redirect;
            return;
        }

        target_message.innerHTML = message(json.error, "warning");
    }catch (error) {
        target_message.innerHTML = message(error.message, "danger");
    }
};