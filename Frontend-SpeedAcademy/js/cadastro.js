const cadastroForm =
    document.querySelector(".cadastro-form");

const nomeInput =
    document.getElementById("nome");

const nascimentoInput =
    document.getElementById("nascimento");

const emailInput =
    document.getElementById("email");

const senhaInput =
    document.getElementById("senha");

const confirmarSenhaInput =
    document.getElementById("confirmarSenha");

/* ========= MÁSCARA DATA ========= */

nascimentoInput.addEventListener("input", (e) => {

    let value = e.target.value;

    value = value.replace(/\D/g, "");

    value = value.replace(
        /(\d{2})(\d)/,
        "$1/$2"
    );

    value = value.replace(
        /(\d{2})(\d)/,
        "$1/$2"
    );

    value = value.replace(
        /(\/\d{4})\d+?$/,
        "$1"
    );

    e.target.value = value;
});

/* ========= SUBMIT ========= */

cadastroForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const nome =
        nomeInput.value.trim();

    const nascimento =
        nascimentoInput.value.trim();

    const email =
        emailInput.value.trim();

    const senha =
        senhaInput.value.trim();

    const confirmarSenha =
        confirmarSenhaInput.value.trim();

    /* ========= VALIDAÇÕES ========= */

    if (
        !nome ||
        !nascimento ||
        !email ||
        !senha ||
        !confirmarSenha
    ) {

        alert("Preencha todos os campos.");

        return;
    }

    if (nome.length < 3) {

        alert(
            "Digite um nome válido."
        );

        return;
    }

    if (!validarData(nascimento)) {

        alert(
            "Digite uma data válida."
        );

        return;
    }

    if (!validarEmail(email)) {

        alert(
            "Digite um e-mail válido."
        );

        return;
    }

    if (senha.length < 6) {

        alert(
            "A senha deve ter pelo menos 6 caracteres."
        );

        return;
    }

    if (senha !== confirmarSenha) {

        alert(
            "As senhas não coincidem."
        );

        return;
    }

    /* ========= ENVIO API ========= */

    const partesData =
        nascimento.split("/");

    const dataFormatada =
        `${partesData[2]}-${partesData[1]}-${partesData[0]}`;

    const cliente = {
        nome: nome,
        email: email,
        senha: senha,
        telefone: "",
        dataNascimento: dataFormatada
    };

    try {

        const response = await fetch(
            "http://localhost:5251/api/AuthApi/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(cliente)
            }
        );

        const dados =
            await response.json();

        if (!response.ok) {

            alert(
                dados.mensagem ||
                "Erro ao cadastrar."
            );

            return;
        }

        cadastroForm.reset();

        window.location.href =
            "login.html";

    } catch {

        alert(
            "Erro ao conectar com o servidor."
        );
    }

});

/* ========= EMAIL ========= */

function validarEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);
}

/* ========= DATA ========= */

function validarData(data) {

    const regex =
        /^(\d{2})\/(\d{2})\/(\d{4})$/;

    if (!regex.test(data)) {

        return false;
    }

    const partes = data.split("/");

    const dia =
        parseInt(partes[0]);

    const mes =
        parseInt(partes[1]);

    const ano =
        parseInt(partes[2]);

    if (
        dia < 1 || dia > 31 ||
        mes < 1 || mes > 12 ||
        ano < 1900 || ano > 2100
    ) {

        return false;
    }

    return true;
}