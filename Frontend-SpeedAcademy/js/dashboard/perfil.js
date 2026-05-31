const usuarioLogado =
    JSON.parse(
        localStorage.getItem("usuarioLogado")
    );

if (!usuarioLogado) {

    window.location.href =
        "../login.html";
}

const campoNome =
    document.getElementById("perfilNome");

const campoEmail =
    document.getElementById("perfilEmail");

const campoId =
    document.getElementById("perfilId");

if (campoNome) {

    campoNome.textContent =
        usuarioLogado.cliente.nome;
}

if (campoEmail) {

    campoEmail.textContent =
        usuarioLogado.cliente.email;
}

if (campoId) {

    campoId.textContent =
        usuarioLogado.cliente.idCliente;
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