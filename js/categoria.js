const ref = db.ref("categoria");

$("#salvar").click(function () {
    let nome = $("#nome").val();
    let informacoes = $("#Informacoes").val();

    if (nome === "" || informacoes === "") {
        alert('Preencha todos os campos');
        return;
    }

    ref.push({ nome, informacoes });

    limpar();
});

function limpar() {
    $("#nome").val("");
    $("#Informacoes").val("");
    $("#nome").focus();
};