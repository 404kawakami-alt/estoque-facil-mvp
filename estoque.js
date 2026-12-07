
/* VALIDAÇÃO DE QUANTIDADE */

function validarQuantidade(quantidade) {
    return Number.isSafeInteger(quantidade) && quantidade > 0;
}


/* VALIDAÇÃO DE ESTOQUE */

function validarEstoque(estoque) {
    return Number.isSafeInteger(estoque) && estoque >= 0;
}


/* VALIDAÇÃO DE PREÇO */

function validarPreco(preco) {
    return Number.isSafeInteger(preco) && preco > 0;
}


/* VERIFICAÇÃO DE DISPONIBILIDADE */

function verificarEstoque(estoque, quantidade) {
    return (
        validarEstoque(estoque) &&
        validarQuantidade(quantidade) &&
        quantidade <= estoque
    );
}


/* CÁLCULO DO VALOR DA VENDA */

function calcularTotal(preco, quantidade) {

    if (!validarPreco(preco) || !validarQuantidade(quantidade)) {
        return 0;
    }

    const total = preco * quantidade;

    if (!Number.isSafeInteger(total)) {
        return 0;
    }

    return total;
}


/* ATUALIZAÇÃO DE ESTOQUE */

function atualizarEstoque(estoque, quantidade) {

    if (!verificarEstoque(estoque, quantidade)) {
        return estoque;
    }

    return estoque - quantidade;
}


/* EXPORTAÇÃO PARA TESTES AUTOMATIZADOS */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validarQuantidade,
        validarEstoque,
        validarPreco,
        verificarEstoque,
        calcularTotal,
        atualizarEstoque
    };
}
