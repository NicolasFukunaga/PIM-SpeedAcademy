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

const usuarioLogado =
    JSON.parse(
        localStorage.getItem(
            "usuarioLogado"
        )
    );

const nomeUsuario =
    usuarioLogado?.cliente?.nome;

const nomeUsuarioTopbar =
    document.getElementById(
        "nomeUsuarioTopbar"
    );

if (
    nomeUsuarioTopbar &&
    nomeUsuario
) {

    nomeUsuarioTopbar.textContent =
        nomeUsuario;
}