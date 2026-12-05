
function validarQuantidade(quantidade) {
    return Number.isSafeInteger(quantidade) && quantidade > 0;
}

function verificarEstoque(estoque, quantidade) {
    return validarQuantidade(quantidade) && quantidade <= estoque;
}

function calcularTotal(preco, quantidade) {
    return preco * quantidade;
}

function atualizarEstoque(estoque, quantidade) {
    if (!verificarEstoque(estoque, quantidade)) {
        return estoque;
    }

    return estoque - quantidade;
}

// Permite utilizar as funções nos testes do Jest
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validarQuantidade,
        verificarEstoque,
        calcularTotal,
        atualizarEstoque
    };
}
