const form = document.querySelector("#login");
const target_message = document.querySelector("#message");



form.onsubmit = async e => {
    e.preventDefault();

    const email = document.querySelector("#email").value;
    const pass = document.querySelector("#password").value;

    if(email.trim() == "" || pass.trim() == "") {
        console.log("Poner mensaje de rellenar todos los campos!");
        return;
    }

    try {
        const response = await fetch("/login", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify( { email: email, password : pass } )
        });

        const json = await response.json();

        if(response.ok){
            console.log(json)
            window.location.href = json.redirect;
            return;
        }

        target_message.innerHTML = message(json.error, "warning");
    }catch (error){
        target_message.innerHTML = message(error.message, "danger");
    }
    
}