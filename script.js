
/* PRODUTOS INICIAIS */

const initial = [
    { id: 1, name: 'Martelo de Unha 25 mm', price: 3990, stock: 20 },
    { id: 2, name: 'Tinta Acrílica Branca 3,6 L', price: 8990, stock: 15 },
    { id: 3, name: 'Cimento 50 kg', price: 3490, stock: 30 },
    { id: 4, name: 'Trena 5 metros', price: 2490, stock: 8 },
    { id: 5, name: 'Rolo de Pintura 23 cm', price: 1990, stock: 3 },
    { id: 6, name: 'Chave de Fenda', price: 1590, stock: 12 },
    { id: 7, name: 'Alicate Universal', price: 4590, stock: 10 },
    { id: 8, name: 'Lixa para Madeira', price: 350, stock: 0 }
];

let products = initial;
let result;


/* ARMAZENAMENTO LOCAL */

try {
    const saved = localStorage.getItem('estoque-facil-v1');

    if (saved) {
        products = JSON.parse(saved);
    }

} catch (e) {
    console.warn('Armazenamento indisponível', e);
}

function save() {
    try {
        localStorage.setItem(
            'estoque-facil-v1',
            JSON.stringify(products)
        );

        return true;

    } catch (e) {
        return false;
    }
}


/* FUNÇÕES AUXILIARES */

const money = n => (n / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

const esc = s => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const screen = document.getElementById('screen');


/* NAVEGAÇÃO ENTRE TELAS */

function go(page) {

    // MENU PRINCIPAL

    if (page === 'home') {
        screen.innerHTML = `
            <h2>Menu principal</h2>

            <p>Selecione a operação que deseja realizar.</p>

            <button class="tile" onclick="go('products')">
                <strong>Produtos</strong>
                <small>Visualizar e cadastrar produtos</small>
            </button>

            <button class="tile" onclick="go('sale')">
                <strong>Registrar Venda</strong>
                <small>Realizar venda e atualizar estoque</small>
            </button>

            <button class="tile" onclick="go('stock')">
                <strong>Consultar Estoque</strong>
                <small>Verificar quantidades disponíveis</small>
            </button>
        `;
    }


    // LISTAGEM DE PRODUTOS

    if (page === 'products') {
        screen.innerHTML = `
            <h2>Produtos</h2>

            <div class="panel">
                <table>
                    <thead>
                        <tr>
                            <th>Produto</th>
                            <th>Preço unitário</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${products.map(p => `
                            <tr>
                                <td>${esc(p.name)}</td>
                                <td>${money(p.price)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <button class="primary" onclick="go('add')">
                Cadastrar produto
            </button>
        `;
    }


    // CADASTRO DE PRODUTOS

    if (page === 'add') {
        screen.innerHTML = `
            <h2>Cadastrar produto</h2>

            <form class="panel" onsubmit="addProduct(event)">

                <label for="name">Nome do produto</label>

                <input id="name" required maxlength="80">

                <label for="price">Preço unitário (R$)</label>

                <input id="price" type="number"
                    min="0.01" step="0.01" required>

                <label for="initial">Estoque inicial</label>

                <input id="initial" type="number"
                    min="0" step="1" required>

                <p id="feedback" role="alert"></p>

                <div class="actions">

                    <button class="primary">
                        Salvar produto
                    </button>

                    <button type="button" onclick="go('products')">
                        Cancelar
                    </button>

                </div>

            </form>
        `;
    }


    // CONSULTA DE ESTOQUE

    if (page === 'stock') {
        screen.innerHTML = `
            <h2>Consultar Estoque</h2>

            <div class="panel">
                <table>
                    <thead>
                        <tr>
                            <th>Produto</th>
                            <th>Quantidade</th>
                            <th>Situação</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${products.map(p => `
                            <tr>
                                <td>${esc(p.name)}</td>

                                <td>${p.stock}</td>

                                <td class="${p.stock <= 5 ? 'low' : ''}">
                                    ${p.stock === 0
                                        ? 'Sem estoque'
                                        : p.stock <= 5
                                            ? 'Estoque baixo'
                                            : 'Disponível'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <button onclick="go('home')">
                Voltar ao menu
            </button>
        `;
    }


    // REGISTRO DE VENDA

    if (page === 'sale') {
        screen.innerHTML = `
            <h2>Registrar Venda</h2>

            <form class="panel" onsubmit="sell(event)">

                <label for="product">Produto</label>

                <select id="product" onchange="preview()" required>

                    <option value="">
                        Selecione um produto
                    </option>

                    ${products.map(p => `
                        <option value="${p.id}">
                            ${esc(p.name)} — ${money(p.price)}
                        </option>
                    `).join('')}

                </select>

                <p id="available" aria-live="polite"></p>

                <label for="qty">Quantidade</label>

                <input id="qty" type="number"
                    min="1" step="1" value="1"
                    required oninput="preview()">

                <p>Valor total</p>

                <div class="amount" id="total" aria-live="polite">
                    R$ 0,00
                </div>

                <div class="actions">

                    <button class="primary">
                        Confirmar venda
                    </button>

                    <button type="button" onclick="go('home')">
                        Cancelar
                    </button>

                </div>

            </form>
        `;
    }


    // RESULTADO DA OPERAÇÃO

    if (page === 'result') {
        screen.innerHTML = `
            <h2>Resultado da operação</h2>

            <div role="status"
                class="status ${result.ok ? 'success' : 'error'}">

                <strong>
                    ${result.ok
                        ? 'Venda realizada com sucesso!'
                        : 'Venda não realizada'}
                </strong>

                <p>${esc(result.message)}</p>

            </div>

            <div class="panel">

                <strong>Produto:</strong> ${esc(result.name)}

                <p>Quantidade solicitada: ${result.qty}</p>

                <p>Estoque atual: ${result.stock} unidades</p>

                ${result.ok
                    ? `<strong>Total: ${money(result.total)}</strong>`
                    : ''}

            </div>

            <div class="actions">

                <button class="primary" onclick="go('sale')">
                    Nova venda
                </button>

                <button onclick="go('home')">
                    Voltar ao menu
                </button>

            </div>
        `;
    }


    // ACESSIBILIDADE: FOCO NO TÍTULO

    const heading = screen.querySelector('h2');

    heading.tabIndex = -1;
    heading.focus();
}


/* SELECIONAR PRODUTO */

function selected() {
    return products.find(
        p => p.id === Number(
            document.getElementById('product').value
        )
    );
}


/* CALCULAR VALOR DA VENDA */

function preview() {

    const p = selected();

    const q = Number(
        document.getElementById('qty').value
    );

    document.getElementById('available').textContent =
        p ? `Estoque disponível: ${p.stock} unidades` : '';

    const total = p && validarQuantidade(q)
        ? calcularTotal(p.price, q)
        : 0;

    document.getElementById('total').textContent =
        money(total);
}


/* REALIZAR VENDA */

function sell(e) {

    e.preventDefault();

    const p = selected();

    const q = Number(
        document.getElementById('qty').value
    );

    // Validar produto e quantidade

    if (!p || !validarQuantidade(q)) {
        return;
    }

    // Calcular o total antes de atualizar o estoque

    const total = calcularTotal(p.price, q);

    let ok = false;
    let message = '';

    // Validar regras de negócio

    if (!validarEstoque(p.stock)) {

        message = 'O produto possui um estoque inválido.';

    } else if (!validarPreco(p.price)) {

        message = 'O produto possui um preço inválido.';

    } else if (total === 0) {

        message = 'Não foi possível calcular o valor da venda.';

    } else if (!verificarEstoque(p.stock, q)) {

        message = 'Estoque insuficiente. Reduza a quantidade e tente novamente.';

    } else {

        const estoqueAnterior = p.stock;

        p.stock = atualizarEstoque(p.stock, q);

        if (save()) {

            ok = true;

            message = 'O estoque foi atualizado automaticamente.';

        } else {

            // Restaurar estoque caso o salvamento falhe

            p.stock = estoqueAnterior;

            message = 'Não foi possível salvar a venda. O estoque não foi alterado.';
        }
    }

    // Registrar resultado da operação

    result = {
        ok,
        name: p.name,
        qty: q,
        stock: p.stock,
        total,
        message
    };

    go('result');
}


/* CADASTRAR PRODUTO */

function addProduct(e) {

    e.preventDefault();

    const name = document.getElementById('name').value.trim();

    const priceInput = document.getElementById('price').value;

    const stockInput = document.getElementById('initial').value;

    const price = Math.round(Number(priceInput) * 100);

    const stock = Number(stockInput);

    // Validar informações do produto

    if (
        !name ||
        name.length > 80 ||
        priceInput.trim() === '' ||
        stockInput.trim() === '' ||
        !validarPreco(price) ||
        !validarEstoque(stock)
    ) {
        document.getElementById('feedback').textContent =
            'Informe dados válidos.';

        return;
    }

    // Adicionar produto ao sistema

    products.push({
        id: Math.max(0, ...products.map(p => p.id)) + 1,
        name,
        price,
        stock
    });

    // Salvar produto no armazenamento local

    if (!save()) {

        document.getElementById('feedback').textContent =
            'Não foi possível salvar no navegador.';

        products.pop();

        return;
    }

    go('products');
}


/* INICIAR SISTEMA */

go('home');

/* EXPORTAÇÃO PARA TESTES AUTOMATIZADOS */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        go,
        preview,
        sell,
        addProduct
    };
}