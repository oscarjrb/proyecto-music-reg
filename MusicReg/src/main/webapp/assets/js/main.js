let Configuration = {
    THEME: {
        LIGHT: "light",
        DARK: "dark",
        NAME: "local-storage-theme-key"
    }
};

let html = document.querySelector("html");
let seleccionarTema = document.querySelector("section#cambiarTema select");
let buscarBoton = document.querySelector("#buscarBoton");
let acercaDeBoton = document.querySelector("#acercaDeBoton");
let acercaDeFooter = document.querySelector("#acercaDeFooter");
let estadisticasBoton = document.querySelector("#estadisticasBoton");
let limpiarModelBoton = document.querySelector("#limpiarModelBoton");
let buscarInput = document.querySelector("#buscarInput");
let limpiarBuscarBoton = document.querySelector("#limpiarBuscarBoton");
let confirmarBorrarButon = document.querySelector("#confirmarBorrarButon");
let formularioCancion = document.querySelector("#añadirCancionForm");
let action = new Action(html);

action.restoreFormDraft();
formularioCancion.addEventListener("input", action.saveFormDraft.bind(action));
formularioCancion.addEventListener("change", action.saveFormDraft.bind(action));

let agregarCancionBtn = document.querySelector("#agregarCancionBoton");
agregarCancionBtn.addEventListener("click", action.showAgregarCancionModal.bind(action));

let confirmarAñadirCancion = document.querySelector("#confirmarAñadirCancion");
confirmarAñadirCancion.addEventListener("click", action.send.bind(action));

action.loadTheme(seleccionarTema);
seleccionarTema.addEventListener("change", action.changeTheme.bind(action));
buscarBoton.addEventListener("click", action.showbuscarModal.bind(action));
acercaDeBoton.addEventListener("click", action.showAcercaDeModal.bind(action));
acercaDeFooter.addEventListener("click", action.showAcercaDeModal.bind(action));

estadisticasBoton.addEventListener("click", function() {
    action.showEstadicaModal();
    action.loadStatistics();
});

limpiarModelBoton.addEventListener("click", action.showClearModelModal.bind(action));
limpiarBuscarBoton.addEventListener("click", action.searchSongs.bind(action));
buscarInput.addEventListener("input", action.searchSongs.bind(action));
buscarInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") action.searchSongs();
});
confirmarBorrarButon.addEventListener("click", action.clearModel.bind(action));

action.updateRecentSongs();
