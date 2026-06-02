const botoesPlano =
    document.querySelectorAll(".plano-btn");

const modalConfirmacao =
    document.getElementById(
        "modalConfirmacao"
    );

const modalSucesso =
    document.getElementById(
        "modalSucesso"
    );

const textoConfirmacao =
    document.getElementById(
        "textoConfirmacao"
    );

const confirmarPlano =
    document.getElementById(
        "confirmarPlano"
    );

const cancelarPlano =
    document.getElementById(
        "cancelarPlano"
    );

const fecharSucesso =
    document.getElementById(
        "fecharSucesso"
    );

const planoAtualTitulo =
    document.getElementById(
        "planoAtualTitulo"
    );

let planoSelecionado = "";

/* ========================= */
/* USUÁRIO LOGADO */
/* ========================= */

const usuarioLogado =
    JSON.parse(
        localStorage.getItem(
            "usuarioLogado"
        )
    );

const idCliente =
    usuarioLogado?.cliente?.idCliente;

/* ========================= */
/* USUÁRIO DEMO */
/* ========================= */

if (idCliente === 19) {

    localStorage.setItem(
        `planoAtual_${idCliente}`,
        "Premium"
    );
}

/* ========================= */
/* CARREGAR PLANO SALVO */
/* ========================= */

const planoSalvo =
    localStorage.getItem(
        `planoAtual_${idCliente}`
    );

if (
    planoSalvo &&
    planoAtualTitulo
) {

    planoAtualTitulo.textContent =
        `Plano ${planoSalvo}`;
}

/* ========================= */
/* AJUSTE VISUAL DEMO */
/* ========================= */

if (
    idCliente === 19 &&
    planoAtualTitulo
) {

    planoAtualTitulo.textContent =
        "Plano Premium";

    botoesPlano.forEach(
        (botao) => {

            if (
                botao.dataset.plano ===
                "Premium"
            ) {

                botao.textContent =
                    "Plano Atual";

                botao.disabled =
                    true;

                botao.style.opacity =
                    "0.6";

                botao.style.cursor =
                    "default";
            }

        }
    );
}

/* ========================= */
/* ABRIR MODAL */
/* ========================= */

botoesPlano.forEach((botao) => {

    botao.addEventListener(
        "click",
        () => {

            planoSelecionado =
                botao.dataset.plano;

            textoConfirmacao.textContent =
                `Tem certeza que deseja alterar seu plano para ${planoSelecionado}?`;

            modalConfirmacao.classList.add(
                "active"
            );
        }
    );
});

/* ========================= */
/* CANCELAR */
/* ========================= */

cancelarPlano.addEventListener(
    "click",
    () => {

        modalConfirmacao.classList.remove(
            "active"
        );
    }
);

/* ========================= */
/* CONFIRMAR */
/* ========================= */

confirmarPlano.addEventListener(
    "click",
    () => {

        if (planoAtualTitulo) {

            planoAtualTitulo.textContent =
                `Plano ${planoSelecionado}`;
        }

        localStorage.setItem(
            `planoAtual_${idCliente}`,
            planoSelecionado
        );

        modalConfirmacao.classList.remove(
            "active"
        );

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
    }
);

/* ========================= */
/* TOPBAR */
/* ========================= */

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

/* ========================= */
/* LOGOUT */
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