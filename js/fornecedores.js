const ref = db.ref("fornecedores");

$("#salvar").click(function () {
    let nome = $("#nome").val();
    let cnpj = $("#cnpj").val();
    let email = $("#email").val();
    let estado = $("input[name='estado']:checked").val();

    if (nome === "" || cnpj === "" || email === "" || !estado) {
        alert('Preencha todos os campos');
        return;
    }

    ref.push({ nome, email, cnpj, estado });

    limpar();
});

function limpar() {
    $("#nome").val("");
    $("#cnpj").val("");
    $("#email").val("");
    $("input[name='estado']").prop("checked", false);
    $("#cnpj").val();
    $("#nome").focus();
    
};