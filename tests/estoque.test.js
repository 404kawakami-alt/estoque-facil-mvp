
/* IMPORTAÇÃO DAS REGRAS DE NEGÓCIO */

const {
    validarQuantidade,
    verificarEstoque,
    calcularTotal,
    atualizarEstoque
} = require('../estoque');


/* TESTES DE VALIDAÇÃO DE QUANTIDADE */

describe('Validação de quantidade', () => {

    test('Deve aceitar uma quantidade válida', () => {
        expect(validarQuantidade(2)).toBe(true);
    });

    test('Deve rejeitar quantidade zero', () => {
        expect(validarQuantidade(0)).toBe(false);
    });

    test('Deve rejeitar quantidade negativa', () => {
        expect(validarQuantidade(-2)).toBe(false);
    });

    test('Deve rejeitar quantidade fracionada', () => {
        expect(validarQuantidade(1.5)).toBe(false);
    });

});


/* TESTES DE DISPONIBILIDADE DE ESTOQUE */

describe('Verificação de estoque', () => {

    test('Deve permitir venda com estoque suficiente', () => {
        expect(verificarEstoque(15, 2)).toBe(true);
    });

    test('Deve bloquear venda com estoque insuficiente', () => {
        expect(verificarEstoque(3, 5)).toBe(false);
    });

});


/* TESTES DE CÁLCULO DA VENDA */

describe('Cálculo do valor da venda', () => {

    test('Deve calcular corretamente o valor total', () => {
        expect(calcularTotal(8990, 2)).toBe(17980);
    });

});


/* TESTES DE ATUALIZAÇÃO DE ESTOQUE */

describe('Atualização de estoque', () => {

    test('Deve reduzir corretamente o estoque', () => {
        expect(atualizarEstoque(15, 2)).toBe(13);
    });

    test('Deve manter o estoque quando a venda for inválida', () => {
        expect(atualizarEstoque(3, 5)).toBe(3);
    });

    test('Deve permitir a venda de todo o estoque', () => {
        expect(atualizarEstoque(5, 5)).toBe(0);
    });

});
