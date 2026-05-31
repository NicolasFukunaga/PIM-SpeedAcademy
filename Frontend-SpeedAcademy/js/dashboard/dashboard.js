const usuarioLogado =
    JSON.parse(
        localStorage.getItem("usuarioLogado")
    );

if (!usuarioLogado) {

    window.location.href =
        "../login.html";
}

const nomeUsuario =
    usuarioLogado.cliente.nome;

const primeiroNome =
    nomeUsuario.split(" ")[0];

const tituloDashboard =
    document.getElementById("nomeDashboard");

if (tituloDashboard) {

    tituloDashboard.textContent =
        primeiroNome;
}

const logoutButton =
    document.getElementById(
        "logoutButton"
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