const botoesAdicionar =
    document.querySelectorAll(".adicionar-btn");

const listaCarrinho =
    document.getElementById("listaCarrinho");

const subtotal =
    document.getElementById("subtotal");

const valorTotal =
    document.getElementById("valorTotal");

const finalizarCompra =
    document.getElementById("finalizarCompra");

const modalConfirmacao =
    document.getElementById("modalConfirmacao");

const modalSucesso =
    document.getElementById("modalSucesso");

const textoConfirmacaoCompra =
    document.getElementById(
        "textoConfirmacaoCompra"
    );

const cancelarCompra =
    document.getElementById(
        "cancelarCompra"
    );

const confirmarCompra =
    document.getElementById(
        "confirmarCompra"
    );

const fecharModal =
    document.getElementById(
        "fecharModal"
    );

let carrinho = [];

/* ========================= */
/* ADICIONAR PRODUTO */
/* ========================= */

botoesAdicionar.forEach((botao) => {

    botao.addEventListener(
        "click",
        () => {

            const produto =
                botao.dataset.produto;

            const preco =
                Number(
                    botao.dataset.preco
                );

            const produtoExistente =
                carrinho.find(
                    item =>
                        item.produto === produto
                );

            if (produtoExistente) {

                produtoExistente.quantidade++;

            } else {

                carrinho.push({

                    produto,

                    preco,

                    quantidade: 1

                });

            }

            renderizarCarrinho();

        }
    );

});

/* ========================= */
/* RENDERIZAR CARRINHO */
/* ========================= */

function renderizarCarrinho() {

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `
            <p>
                Nenhum produto adicionado.
            </p>
        `;

        subtotal.textContent =
            "R$ 0,00";

        valorTotal.textContent =
            "R$ 0,00";

        return;
    }

    let total = 0;

    listaCarrinho.innerHTML = "";

    carrinho.forEach(
        (item, index) => {

            const valorItem =
                item.preco *
                item.quantidade;

            total += valorItem;

            const card =
                document.createElement(
                    "div"
                );

            card.classList.add(
                "item-carrinho"
            );

            card.innerHTML = `

                <div class="item-info">

                    <h4>
                        ${item.produto}
                    </h4>

                    <span>
                        R$ ${valorItem
                    .toFixed(2)
                    .replace(".", ",")}
                    </span>

                </div>

                <div class="item-actions">

                    <div class="controles">

                        <button
                            class="btn-qtd diminuir"
                            data-index="${index}">
                            -
                        </button>

                        <span>
                            ${item.quantidade}
                        </span>

                        <button
                            class="btn-qtd aumentar"
                            data-index="${index}">
                            +
                        </button>

                    </div>

                    <button
                        class="btn-remover"
                        data-index="${index}">

                        Remover

                    </button>

                </div>

            `;

            listaCarrinho.appendChild(
                card
            );

        }
    );

    subtotal.textContent =
        `R$ ${total
            .toFixed(2)
            .replace(".", ",")}`;

    valorTotal.textContent =
        `R$ ${total
            .toFixed(2)
            .replace(".", ",")}`;

    configurarAcoesCarrinho();
}

/* ========================= */
/* CONTROLES */
/* ========================= */

function configurarAcoesCarrinho() {

    document
        .querySelectorAll(".aumentar")
        .forEach((botao) => {

            botao.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            botao.dataset.index
                        );

                    carrinho[index]
                        .quantidade++;

                    renderizarCarrinho();

                }
            );

        });

    document
        .querySelectorAll(".diminuir")
        .forEach((botao) => {

            botao.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            botao.dataset.index
                        );

                    carrinho[index]
                        .quantidade--;

                    if (
                        carrinho[index]
                            .quantidade <= 0
                    ) {

                        carrinho.splice(
                            index,
                            1
                        );

                    }

                    renderizarCarrinho();

                }
            );

        });

    document
        .querySelectorAll(".btn-remover")
        .forEach((botao) => {

            botao.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            botao.dataset.index
                        );

                    carrinho.splice(
                        index,
                        1
                    );

                    renderizarCarrinho();

                }
            );

        });

}

/* ========================= */
/* ABRIR CONFIRMAÇÃO */
/* ========================= */

finalizarCompra.addEventListener(
    "click",
    () => {

        if (carrinho.length === 0) {

            alert(
                "Adicione produtos ao carrinho."
            );

            return;
        }

        const total =
            carrinho.reduce(
                (
                    soma,
                    item
                ) =>
                    soma +
                    (
                        item.preco *
                        item.quantidade
                    ),
                0
            );

        textoConfirmacaoCompra.textContent =
            `Deseja confirmar a compra no valor de R$ ${total
                .toFixed(2)
                .replace(".", ",")}?`;

        modalConfirmacao
            .classList
            .add(
                "active"
            );

    }
);

/* ========================= */
/* CANCELAR */
/* ========================= */

cancelarCompra.addEventListener(
    "click",
    () => {

        modalConfirmacao
            .classList
            .remove(
                "active"
            );

    }
);

/* ========================= */
/* CONFIRMAR COMPRA */
/* ========================= */

confirmarCompra.addEventListener(
    "click",
    () => {

        const pedidos =
            JSON.parse(
                localStorage.getItem(
                    "pedidos"
                )
            ) || [];

        const total =
            carrinho.reduce(
                (
                    soma,
                    item
                ) =>
                    soma +
                    (
                        item.preco *
                        item.quantidade
                    ),
                0
            );

        const usuarioLogado =
            JSON.parse(
                localStorage.getItem(
                    "usuarioLogado"
                )
            );

        const novoPedido = {

            id:
                Date.now(),

            usuarioEmail:
                usuarioLogado.cliente.email,

            data:
                new Date()
                    .toLocaleDateString(
                        "pt-BR"
                    ),

            status:
                "Processando",

            total,

            itens:
                [...carrinho]

        };

        pedidos.push(
            novoPedido
        );

        localStorage.setItem(
            "pedidos",
            JSON.stringify(
                pedidos
            )
        );

        carrinho = [];

        renderizarCarrinho();

        modalConfirmacao
            .classList
            .remove(
                "active"
            );

        modalSucesso
            .classList
            .add(
                "active"
            );

    }
);

/* ========================= */
/* FECHAR MODAL */
/* ========================= */

fecharModal.addEventListener(
    "click",
    () => {

        modalSucesso
            .classList
            .remove(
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