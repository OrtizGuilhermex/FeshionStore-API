document.addEventListener('DOMContentLoaded', () => {
    const lista = document.getElementById('products-list');
    const modelo = document.querySelector('.card');
    let todosProdutos = [];

    async function buscarProdutos() {
        const resposta = await fetch('https://api.escuelajs.co/api/v1/products');
        todosProdutos = await resposta.json();
        renderizar(todosProdutos);
        preencherCategorias();
    }

    function renderizar(listaDeProdutos) {
        lista.innerHTML = "";
        listaDeProdutos.forEach(product => {
            const card = modelo.cloneNode(true);
            card.querySelector('.card-img').src = product.images[0];
            card.querySelector('.card-title').textContent = product.title;
            card.querySelector('.card-price').textContent = `R$ ${product.price}`;
            card.querySelector('.card-category').textContent = product.category.name;
            card.querySelector('.btn-small').href = `detail.html?id=${product.id}`;
            lista.appendChild(card);
        });
    }

    function preencherCategorias() {
        const select = document.getElementById('category-filter');
        const categorias = [...new Set(todosProdutos.map(p => p.category.name))];
        categorias.forEach(cat => {
            select.innerHTML += `<option value="${cat}">${cat}</option>`;
        });
    }

    window.filterProducts = (cat) => {
        if (cat === "") {
            renderizar(todosProdutos);
        } else {
            const filtrados = todosProdutos.filter(p => p.category.name === cat);
            renderizar(filtrados);
        }
    };

    buscarProdutos();
});

function toggleTheme() {
    const root = document.documentElement;
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}