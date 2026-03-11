function validateForm(){
    let name = document.forms["store"]["cname"].value;
    document.forms["store"]["cname"].value = name.trim();
    if(name.trim() === ""){
        alert("Input your name, not a space");
        return false;
    }

}