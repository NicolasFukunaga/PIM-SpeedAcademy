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

const chaveAgendamentos =
    `agendamentos_${idCliente}`;

/* ========================= */
/* AGENDAMENTOS */
/* ========================= */

const dataInput =
    document.getElementById(
        "dataAgendamento"
    );

const horarioInput =
    document.getElementById(
        "horarioAgendamento"
    );

const confirmarButton =
    document.getElementById(
        "confirmarAgendamento"
    );

const modalSucesso =
    document.getElementById(
        "modalSucesso"
    );

const fecharModalButton =
    document.getElementById(
        "fecharModalSucesso"
    );

const textoSucesso =
    document.getElementById(
        "textoSucesso"
    );

const listaAgendamentos =
    document.getElementById(
        "listaAgendamentos"
    );

function carregarAgendamentos() {

    let agendamentos =
        JSON.parse(
            localStorage.getItem(
                chaveAgendamentos
            )
        ) || [];

    /* ========================= */
    /* USUÁRIO DEMO */
    /* ========================= */

    if (
        idCliente === 19 &&
        agendamentos.length === 0
    ) {

        agendamentos = [

            {
                modalidade:
                    "Funcional",

                data:
                    "03/06/2026",

                horario:
                    "19:00"
            },

            {
                modalidade:
                    "Musculação",

                data:
                    "05/06/2026",

                horario:
                    "08:00"
            }

        ];
    }

    if (
        agendamentos.length === 0
    ) {

        listaAgendamentos.innerHTML =
            `
            <div class="agendamento-card">

                <h3>
                    Nenhum agendamento
                </h3>

                <p>
                    Você ainda não possui aulas agendadas.
                </p>

            </div>
            `;

        return;
    }

    listaAgendamentos.innerHTML =
        "";

    agendamentos.forEach(
        (agendamento) => {

            listaAgendamentos.innerHTML +=
                `
                <div class="agendamento-card">

                    <h3>
                        ${agendamento.modalidade}
                    </h3>

                    <p>
                        ${agendamento.data}
                        às
                        ${agendamento.horario}
                    </p>

                </div>
                `;
        }
    );
}

carregarAgendamentos();

confirmarButton.addEventListener(
    "click",
    () => {

        const modalidade =
            selectModalidade.value;

        const data =
            dataInput.value;

        const horario =
            horarioInput.value;

        if (
            !modalidade ||
            !data ||
            !horario
        ) {

            alert(
                "Preencha todos os campos."
            );

            return;
        }

        const dataFormatada =
            new Date(
                data + "T00:00:00"
            ).toLocaleDateString(
                "pt-BR"
            );

        const novoAgendamento = {

            modalidade,

            data:
                dataFormatada,

            horario
        };

        const agendamentos =
            JSON.parse(
                localStorage.getItem(
                    chaveAgendamentos
                )
            ) || [];

        agendamentos.push(
            novoAgendamento
        );

        localStorage.setItem(
            chaveAgendamentos,
            JSON.stringify(
                agendamentos
            )
        );

        textoSucesso.textContent =
            `Modalidade: ${modalidade} | Data: ${dataFormatada} | Horário: ${horario}`;

        modalSucesso.classList.add(
            "active"
        );

        carregarAgendamentos();

        dataInput.value = "";

        horarioInput.value = "";

        selectModalidade.selectedIndex = 0;
    }
);

fecharModalButton.addEventListener(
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