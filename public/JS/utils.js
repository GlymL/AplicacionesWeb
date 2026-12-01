
function message(text, type = "info"){
    let html = `<p class="badge fs-5 bg-`+ type +`"> ` + text;
    return html;
}