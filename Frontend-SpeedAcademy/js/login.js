const loginForm =
    document.querySelector(".login-form");

const emailInput =
    document.getElementById("email");

const senhaInput =
    document.getElementById("senha");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email =
        emailInput.value.trim();

    const senha =
        senhaInput.value.trim();

    /* ========= VALIDAÇÕES ========= */

    if (!email || !senha) {

        alert("Preencha todos os campos.");

        return;
    }

    try {

        const resposta = await fetch(
            "http://localhost:5251/api/AuthApi/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    senha
                })
            }
        );

        if (!resposta.ok) {

            alert("E-mail ou senha inválidos.");

            return;
        }

        const usuario =
            await resposta.json();

        console.log(usuario);

        /* ========= SALVA SESSÃO ========= */

        localStorage.setItem(
            "usuarioLogado",
            JSON.stringify(usuario)
        );

        /* ========= REDIRECIONAMENTO ========= */

        window.location.href =
            "./dashboard/dashboard.html";

    } catch (erro) {

        console.error(erro);

        alert(
            "Erro ao conectar com o servidor."
        );
    }
});