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