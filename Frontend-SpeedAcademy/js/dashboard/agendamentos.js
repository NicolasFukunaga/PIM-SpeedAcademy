const selectModalidade =
    document.getElementById("modalidade");

const parametros =
    new URLSearchParams(
        window.location.search
    );

const modalidade =
    parametros.get(
        "modalidade"
    );

if (modalidade === "Musculacao") {

    selectModalidade.value =
        "Musculação";
}

if (modalidade === "Natacao") {

    selectModalidade.value =
        "Natação";
}

if (modalidade === "Funcional") {

    selectModalidade.value =
        "Funcional";
}

/* ========================= */
/* LOGOUT */
/* ========================= */

const logoutButton =
    document.querySelector(
        ".logout-button"
    );

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                "usuarioLogado"
            );

            window.location.href =
                "../homepage.html";

        }
    );

}