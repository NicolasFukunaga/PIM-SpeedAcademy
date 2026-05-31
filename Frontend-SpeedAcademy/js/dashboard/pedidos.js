const pedidosContainer =
    document.getElementById(
        "listaPedidos"
    );

/* ========================= */
/* CARREGAR PEDIDOS */
/* ========================= */

function carregarPedidos() {

    const usuarioLogado =
        JSON.parse(
            localStorage.getItem(
                "usuarioLogado"
            )
        );

    const todosPedidos =
        JSON.parse(
            localStorage.getItem(
                "pedidos"
            )
        ) || [];

    const pedidos =
        todosPedidos.filter(
            pedido =>
                pedido.usuarioEmail ===
                usuarioLogado.cliente.email
        );

    pedidosContainer.innerHTML = "";

    if (pedidos.length === 0) {

        pedidosContainer.innerHTML = `

            <div class="sem-pedidos">

                <h3>
                    Nenhum pedido encontrado
                </h3>

                <p>
                    Faça uma compra na SpeedStore.
                </p>

            </div>

        `;

        atualizarResumo([]);

        return;
    }

    pedidos
        .slice()
        .reverse()
        .forEach((pedido) => {

            let classeStatus = "";

            if (
                pedido.status ===
                "Processando"
            ) {

                classeStatus =
                    "status-processando";

            } else if (
                pedido.status ===
                "Enviado"
            ) {

                classeStatus =
                    "status-enviado";

            } else {

                classeStatus =
                    "status-entregue";

            }

            const card =
                document.createElement(
                    "div"
                );

            card.classList.add(
                "pedido-card"
            );

            card.innerHTML = `

                <div class="pedido-numero">
                    Pedido #${pedido.id}
                </div>

                <div class="pedido-data">
                    ${pedido.data}
                </div>

                <div class="pedido-total">
                    R$ ${pedido.total
                    .toFixed(2)
                    .replace(".", ",")}
                </div>

                <div class="status-badge ${classeStatus}">
                    ${pedido.status}
                </div>

                <button
                    class="ver-detalhes"
                    data-id="${pedido.id}">
                    Ver Detalhes
                </button>

            `;

            pedidosContainer.appendChild(
                card
            );

        });

    atualizarResumo(
        pedidos
    );

    configurarDetalhes();
}

/* ========================= */
/* RESUMO */
/* ========================= */

function atualizarResumo(
    pedidos
) {

    const totalPedidos =
        pedidos.length;

    const totalProcessando =
        pedidos.filter(
            pedido =>
                pedido.status ===
                "Processando"
        ).length;

    const totalEnviados =
        pedidos.filter(
            pedido =>
                pedido.status ===
                "Enviado"
        ).length;

    const totalEntregues =
        pedidos.filter(
            pedido =>
                pedido.status ===
                "Entregue"
        ).length;

    const campoTotalPedidos =
        document.getElementById(
            "totalPedidos"
        );

    const campoProcessando =
        document.getElementById(
            "totalProcessando"
        );

    const campoEnviados =
        document.getElementById(
            "totalEnviados"
        );

    const campoEntregues =
        document.getElementById(
            "totalEntregues"
        );

    if (campoTotalPedidos)
        campoTotalPedidos.textContent =
            totalPedidos;

    if (campoProcessando)
        campoProcessando.textContent =
            totalProcessando;

    if (campoEnviados)
        campoEnviados.textContent =
            totalEnviados;

    if (campoEntregues)
        campoEntregues.textContent =
            totalEntregues;
}

/* ========================= */
/* DETALHES */
/* ========================= */

function configurarDetalhes() {

    document
        .querySelectorAll(
            ".ver-detalhes"
        )
        .forEach((botao) => {

            botao.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            botao.dataset.id
                        );

                    const pedidos =
                        JSON.parse(
                            localStorage.getItem(
                                "pedidos"
                            )
                        ) || [];

                    const pedido =
                        pedidos.find(
                            p =>
                                p.id === id
                        );

                    if (!pedido)
                        return;

                    const modal =
                        document.getElementById(
                            "modalDetalhes"
                        );

                    const conteudo =
                        document.getElementById(
                            "modalDetalhesConteudo"
                        );

                    let listaItens = "";

                    pedido.itens.forEach(
                        item => {

                            listaItens += `
                                <li>
                                    ${item.produto}
                                    (${item.quantidade}x)
                                </li>
                            `;

                        }
                    );

                    conteudo.innerHTML = `

                        <p>
                            <strong>Pedido:</strong>
                            #${pedido.id}
                        </p>

                        <p>
                            <strong>Status:</strong>
                            ${pedido.status}
                        </p>

                        <p>
                            <strong>Itens:</strong>
                        </p>

                        <ul>
                            ${listaItens}
                        </ul>

                        <p>
                            <strong>Total:</strong>
                            R$ ${pedido.total
                            .toFixed(2)
                            .replace(".", ",")}
                        </p>

                    `;

                    modal.classList.add(
                        "ativo"
                    );

                }
            );

        });

}

const fecharModalDetalhes =
    document.getElementById(
        "fecharModalDetalhes"
    );

if (fecharModalDetalhes) {

    fecharModalDetalhes
        .addEventListener(
            "click",
            () => {

                document
                    .getElementById(
                        "modalDetalhes"
                    )
                    .classList
                    .remove(
                        "ativo"
                    );

            }
        );
}

/* ========================= */
/* INICIAR */
/* ========================= */

carregarPedidos();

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