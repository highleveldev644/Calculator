let relsulte = document.getElementById("screen");

function AddToScreen(Button) {
    relsulte.value += Button;
}

function Clear() {
    relsulte.value = "";
}

function calculate(){
    try{
        relsulte.value = eval(relsulte.value);
    }
    catch {
        relsulte.value = "Errore";
    }
}