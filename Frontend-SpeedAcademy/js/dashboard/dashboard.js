const usuarioLogado =
    JSON.parse(
        localStorage.getItem(
            "usuarioLogado"
        )
    );

if (!usuarioLogado) {

    window.location.href =
        "../login.html";
}

const nomeUsuario =
    usuarioLogado.cliente.nome;

const primeiroNome =
    nomeUsuario.split(" ")[0];

/* ========================= */
/* HERO */
/* ========================= */

const tituloDashboard =
    document.getElementById(
        "nomeDashboard"
    );

if (tituloDashboard) {

    tituloDashboard.textContent =
        primeiroNome;
}

/* ========================= */
/* TOPBAR */
/* ========================= */

const nomeUsuarioTopbar =
    document.getElementById(
        "nomeUsuarioTopbar"
    );

if (nomeUsuarioTopbar) {

    nomeUsuarioTopbar.textContent =
        nomeUsuario;
}

/* ========================= */
/* USUÁRIO DEMO */
/* ========================= */

const idCliente =
    usuarioLogado.cliente.idCliente;

/* ========================= */
/* PLANO DO USUÁRIO */
/* ========================= */

const planoAtualCard =
    document.getElementById(
        "planoAtual"
    );

const planoDescricaoCard =
    document.getElementById(
        "planoDescricao"
    );

const planoUsuario =
    localStorage.getItem(
        `planoAtual_${idCliente}`
    );

if (
    planoUsuario &&
    planoAtualCard &&
    planoDescricaoCard
) {

    planoAtualCard.textContent =
        `Plano ${planoUsuario}`;

    planoDescricaoCard.textContent =
        "Matrícula ativa";
}


if (idCliente === 19) {

    const treinosConcluidos =
        document.getElementById(
            "treinosConcluidos"
        );

    const diasAtivos =
        document.getElementById(
            "diasAtivos"
        );

    const metaSemanal =
        document.getElementById(
            "metaSemanal"
        );

    const textoTreinos =
        document.getElementById(
            "textoTreinos"
        );

    const textoDias =
        document.getElementById(
            "textoDias"
        );

    const textoMeta =
        document.getElementById(
            "textoMeta"
        );

    if (treinosConcluidos) {

        treinosConcluidos.textContent =
            "47";
    }

    if (diasAtivos) {

        diasAtivos.textContent =
            "26";
    }

    if (metaSemanal) {

        metaSemanal.textContent =
            "92%";
    }

    if (textoTreinos) {

        textoTreinos.textContent =
            "Treinando há 4 meses";
    }

    if (textoDias) {

        textoDias.textContent =
            "26 dias de frequência";
    }

    if (textoMeta) {

        textoMeta.textContent =
            "Meta quase concluída";
    }

    const proximaAulaTitulo =
        document.getElementById(
            "proximaAulaTitulo"
        );

    const proximaAulaTexto =
        document.getElementById(
            "proximaAulaTexto"
        );

    const barraProgresso =
        document.getElementById(
            "barraProgresso"
        );

    const textoProgresso =
        document.getElementById(
            "textoProgresso"
        );

    const planoAtual =
        document.getElementById(
            "planoAtual"
        );

    const planoDescricao =
        document.getElementById(
            "planoDescricao"
        );

    if (proximaAulaTitulo) {

        proximaAulaTitulo.textContent =
            "Treino Funcional";
    }

    if (proximaAulaTexto) {

        proximaAulaTexto.textContent =
            "Hoje às 19:00";
    }

    if (barraProgresso) {

        barraProgresso.style.width =
            "92%";
    }

    if (textoProgresso) {

        textoProgresso.textContent =
            "92% da meta concluída";
    }

    if (planoAtual) {

        planoAtual.textContent =
            "Plano Premium";
    }

    if (planoDescricao) {

        planoDescricao.textContent =
            "Matrícula ativa";
    }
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