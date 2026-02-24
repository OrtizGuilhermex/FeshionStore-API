document.addEventListener('DOMContentLoaded', () => {
    const featureList = document.getElementById('featured-list');
    const templateCard = document.querySelector('.card');

    async function fetchProducts() {
        try {
            const response = await fetch('https://api.escuelajs.co/api/v1/products');
            const products = await response.json();
            featureList.innerHTML = "";

            products.slice(0, 5).forEach(product => {
                const newCard = templateCard.cloneNode(true);
                newCard.querySelector('.card-img').src = product.images[0];
                newCard.querySelector('.card-title').textContent = product.title;
                newCard.querySelector('.card-price').textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;
                newCard.querySelector('.card-category').textContent = product.category.name;
                newCard.querySelector('.btn-small').href = `detail.html?id=${product.id}`;
                featureList.appendChild(newCard);
            });
        } catch (error) {
            console.error('Erro na listagem:', error);
        }
    }

    fetchProducts();
});

function toggleTheme() {
    const root = document.documentElement;
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}