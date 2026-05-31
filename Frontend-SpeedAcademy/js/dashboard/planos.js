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
/* CARREGAR PLANO SALVO */
/* ========================= */

const planoSalvo =
    localStorage.getItem(
        "planoAtual"
    );

if (
    planoSalvo &&
    planoAtualTitulo
) {

    planoAtualTitulo.textContent =
        `Plano ${planoSalvo}`;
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
            "planoAtual",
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