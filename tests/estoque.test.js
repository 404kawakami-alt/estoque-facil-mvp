
/* IMPORTAÇÃO DAS REGRAS DE NEGÓCIO */

const {
    validarQuantidade,
    validarEstoque,
    validarPreco,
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
describe('Validação de estoque', () => {

    test('Deve aceitar estoque zero', () => {
        expect(validarEstoque(0)).toBe(true);
    });

    test('Deve rejeitar estoque negativo', () => {
        expect(validarEstoque(-5)).toBe(false);
    });

    test('Deve rejeitar estoque fracionado', () => {
        expect(validarEstoque(2.5)).toBe(false);
    });

    test('Deve rejeitar estoque em formato de texto', () => {
        expect(validarEstoque('15')).toBe(false);
    });

    test('Deve bloquear venda com estoque inválido', () => {
        expect(verificarEstoque(5.5, 2)).toBe(false);
    });

});


describe('Validação de preço', () => {

    test('Deve aceitar preço válido em centavos', () => {
        expect(validarPreco(8990)).toBe(true);
    });

    test('Deve rejeitar preço zero', () => {
        expect(validarPreco(0)).toBe(false);
    });

    test('Deve rejeitar preço negativo', () => {
        expect(validarPreco(-100)).toBe(false);
    });

    test('Deve rejeitar preço fracionado', () => {
        expect(validarPreco(10.5)).toBe(false);
    });

});


describe('Proteção do cálculo de vendas', () => {

    test('Deve rejeitar cálculo com preço inválido', () => {
        expect(calcularTotal(-100, 2)).toBe(0);
    });

    test('Deve rejeitar cálculo com quantidade inválida', () => {
        expect(calcularTotal(8990, -2)).toBe(0);
    });

    test('Deve rejeitar total acima do limite seguro', () => {
        expect(
            calcularTotal(Number.MAX_SAFE_INTEGER, 2)
        ).toBe(0);
    });

});