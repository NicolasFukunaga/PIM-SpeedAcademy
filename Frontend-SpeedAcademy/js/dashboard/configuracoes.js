/* ========================= */
/* ELEMENTOS */
/* ========================= */

const btnAlterarSenha =
    document.getElementById(
        "btnAlterarSenha"
    );

const btnSalvarNotificacoes =
    document.getElementById(
        "btnSalvarNotificacoes"
    );

const btnEncerrarSessoes =
    document.getElementById(
        "btnEncerrarSessoes"
    );

const modalSenha =
    document.getElementById(
        "modalSenha"
    );

const modalSucesso =
    document.getElementById(
        "modalSucesso"
    );

const modalLogout =
    document.getElementById(
        "modalLogout"
    );

const cancelarSenha =
    document.getElementById(
        "cancelarSenha"
    );

const confirmarSenhaBtn =
    document.getElementById(
        "confirmarSenhaBtn"
    );

const fecharSucesso =
    document.getElementById(
        "fecharSucesso"
    );

const cancelarLogout =
    document.getElementById(
        "cancelarLogout"
    );

const confirmarLogout =
    document.getElementById(
        "confirmarLogout"
    );

const planoAtual =
    document.getElementById(
        "planoAtual"
    );

const tituloSucesso =
    document.getElementById(
        "tituloSucesso"
    );

const textoSucesso =
    document.getElementById(
        "textoSucesso"
    );

/* ========================= */
/* CARREGAR PLANO */
/* ========================= */

const planoSalvo =
    localStorage.getItem(
        "planoAtual"
    );

if (planoAtual) {

    planoAtual.textContent =
        planoSalvo || "Basic";

}

/* ========================= */
/* ALTERAR SENHA */
/* ========================= */

btnAlterarSenha.addEventListener(
    "click",
    () => {

        modalSenha.classList.add(
            "active"
        );

    }
);

cancelarSenha.addEventListener(
    "click",
    () => {

        modalSenha.classList.remove(
            "active"
        );

    }
);

confirmarSenhaBtn.addEventListener(
    "click",
    () => {

        const senhaAtual =
            document.getElementById(
                "senhaAtual"
            ).value;

        const novaSenha =
            document.getElementById(
                "novaSenha"
            ).value;

        const confirmarSenha =
            document.getElementById(
                "confirmarSenha"
            ).value;

        if (
            !senhaAtual ||
            !novaSenha ||
            !confirmarSenha
        ) {

            alert(
                "Preencha todos os campos."
            );

            return;

        }

        if (
            senhaAtual ===
            novaSenha
        ) {

            alert(
                "A nova senha não pode ser igual à atual."
            );

            return;

        }

        if (
            novaSenha !==
            confirmarSenha
        ) {

            alert(
                "As senhas não coincidem."
            );

            return;

        }

        modalSenha.classList.remove(
            "active"
        );

        tituloSucesso.textContent =
            "Senha alterada com sucesso!";

        textoSucesso.textContent =
            "Sua senha foi atualizada com sucesso.";

        modalSucesso.classList.add(
            "active"
        );

    }
);

/* ========================= */
/* FECHAR SUCESSO */
/* ========================= */

fecharSucesso.addEventListener(
    "click",
    () => {

        modalSucesso.classList.remove(
            "active"
        );

        document.getElementById(
            "senhaAtual"
        ).value = "";

        document.getElementById(
            "novaSenha"
        ).value = "";

        document.getElementById(
            "confirmarSenha"
        ).value = "";

    }
);

/* ========================= */
/* NOTIFICAÇÕES */
/* ========================= */

btnSalvarNotificacoes.addEventListener(
    "click",
    () => {

        tituloSucesso.textContent =
            "Preferências salvas!";

        textoSucesso.textContent =
            "Suas preferências de notificação foram atualizadas.";

        modalSucesso.classList.add(
            "active"
        );

    }
);

/* ========================= */
/* LOGOUT GLOBAL */
/* ========================= */

btnEncerrarSessoes.addEventListener(
    "click",
    () => {

        modalLogout.classList.add(
            "active"
        );

    }
);

cancelarLogout.addEventListener(
    "click",
    () => {

        modalLogout.classList.remove(
            "active"
        );

    }
);

confirmarLogout.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "usuarioLogado"
        );

        window.location.href =
            "../homepage.html";

    }
);

/* ========================= */
/* LOGOUT SIDEBAR */
/* ========================= */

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