
/**
 * @jest-environment jsdom
 */

function iniciarSistema() {

    jest.resetModules();

    document.body.innerHTML = '<main id="screen"></main>';

    const regras = require('../estoque');

    Object.assign(globalThis, regras);

    return require('../script');
}

let sistema;

beforeEach(() => {

    localStorage.clear();

    sistema = iniciarSistema();
});

afterEach(() => {

    jest.restoreAllMocks();
});


/* NAVEGAÇÃO */

describe('Integração: navegação', () => {

    test('Deve apresentar o menu principal', () => {

        expect(document.body.textContent)
            .toContain('Menu principal');
    });

    test('Deve apresentar a lista de produtos', () => {

        sistema.go('products');

        expect(document.body.textContent)
            .toContain('Martelo de Unha');
    });

    test('Deve apresentar a consulta de estoque', () => {

        sistema.go('stock');

        expect(document.body.textContent)
            .toContain('Consultar Estoque');
    });

});


/* CADASTRO DE PRODUTOS */

describe('Integração: cadastro de produtos', () => {

    test('Deve cadastrar e armazenar um produto', () => {

        sistema.go('add');

        document.getElementById('name').value = 'Parafuso';
        document.getElementById('price').value = '2.50';
        document.getElementById('initial').value = '50';

        sistema.addProduct({
            preventDefault: jest.fn()
        });

        const produtos = JSON.parse(
            localStorage.getItem('estoque-facil-v1')
        );

        expect(produtos).toContainEqual(
            expect.objectContaining({
                name: 'Parafuso',
                price: 250,
                stock: 50
            })
        );

        expect(document.body.textContent)
            .toContain('Parafuso');
    });

    test('Deve rejeitar cadastro inválido', () => {

        sistema.go('add');

        document.getElementById('name').value = '';
        document.getElementById('price').value = '-10';
        document.getElementById('initial').value = '-5';

        sistema.addProduct({
            preventDefault: jest.fn()
        });

        expect(document.getElementById('feedback').textContent)
            .toContain('Informe dados válidos');

        expect(localStorage.getItem('estoque-facil-v1'))
            .toBeNull();
    });

});


/* REGISTRO DE VENDAS */

describe('Integração: registro de vendas', () => {

    function prepararVenda(quantidade) {

        sistema.go('sale');

        document.getElementById('product').value = '2';

        document.getElementById('qty').value =
            String(quantidade);

        sistema.preview();
    }

    test('Deve apresentar o valor total da venda', () => {

        prepararVenda(2);

        expect(document.getElementById('total').textContent)
            .toContain('179,80');
    });

    test('Deve registrar venda e atualizar o estoque', () => {

        prepararVenda(2);

        sistema.sell({
            preventDefault: jest.fn()
        });

        const produtos = JSON.parse(
            localStorage.getItem('estoque-facil-v1')
        );

        const produto = produtos.find(p => p.id === 2);

        expect(produto.stock).toBe(13);

        expect(document.body.textContent)
            .toContain('Venda realizada com sucesso');
    });

    test('Deve bloquear venda com estoque insuficiente', () => {

        prepararVenda(20);

        sistema.sell({
            preventDefault: jest.fn()
        });

        expect(document.body.textContent)
            .toContain('Estoque insuficiente');

        expect(document.body.textContent)
            .toContain('Estoque atual: 15 unidades');

        expect(localStorage.getItem('estoque-facil-v1'))
            .toBeNull();
    });

    test('Deve preservar os dados após reiniciar o sistema', () => {

        prepararVenda(2);

        sistema.sell({
            preventDefault: jest.fn()
        });

        sistema = iniciarSistema();

        sistema.go('sale');

        document.getElementById('product').value = '2';

        sistema.preview();

        expect(document.getElementById('available').textContent)
            .toContain('13 unidades');
    });

    test('Deve restaurar o estoque quando o salvamento falhar', () => {

        prepararVenda(2);

        jest.spyOn(Storage.prototype, 'setItem')
            .mockImplementation(() => {

                throw new Error('Falha simulada');
            });

        sistema.sell({
            preventDefault: jest.fn()
        });

        expect(document.body.textContent)
            .toContain('Não foi possível salvar a venda');

        expect(document.body.textContent)
            .toContain('Estoque atual: 15 unidades');
    });

});
