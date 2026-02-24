document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    async function fetchProductDetail() {
        if (!productId) return;
        try {
            const response = await fetch(`https://api.escuelajs.co/api/v1/products/${productId}`);
            const product = await response.json();
            
            document.querySelector('.detail-img').src = product.images[0];
            document.querySelector('h1').textContent = product.title;
            document.querySelector('.detail-description').textContent = product.description;
            document.querySelector('.detail-price').textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;
            document.querySelector('.card-category').textContent = `Categoria: ${product.category.name}`;
        } catch (error) { 
            console.error('Erro no detalhe:', error); 
        }
    }
    fetchProductDetail();
});