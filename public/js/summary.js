document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    searchBtn.addEventListener('click', fetchAndDisplayProducts);

    // Initial load
    fetchAndDisplayProducts();
});

async function fetchAndDisplayProducts() {
    const keyword = document.getElementById('search-keyword').value;
    const important = document.getElementById('filter-important').checked;
    const tbody = document.getElementById('summary-tbody');

    let url = '/api/products?';
    const params = [];
    if (keyword) {
        params.push(`keyword=${encodeURIComponent(keyword)}`);
    }
    if (important) {
        params.push(`important=true`);
    }
    url += params.join('&');

    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 401) {
                window.location.href = '/index.html'; // Redirect to login if not authenticated
            }
            throw new Error('Failed to fetch products.');
        }

        const products = await response.json();
        renderProducts(products);

    } catch (error) {
        console.error('Error fetching products:', error);
        tbody.innerHTML = '<tr><td colspan="6">データの取得に失敗しました。</td></tr>';
    }
}

function renderProducts(products) {
    const tbody = document.getElementById('summary-tbody');
    tbody.innerHTML = ''; // Clear existing rows

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">該当する商品はありません。</td></tr>';
        return;
    }

    products.forEach(product => {
        const row = document.createElement('tr');

        const status = getStockStatus(product.stock, product.safety_stock);

        row.innerHTML = `
            <td>${product.sku}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td>${product.safety_stock}</td>
            <td class="${status.className}">${status.text}</td>
        `;
        tbody.appendChild(row);
    });
}

function getStockStatus(stock, safetyStock) {
    if (stock < safetyStock) {
        return { text: '不足', className: 'status-critical' };
    } else if (stock <= safetyStock * 1.2) { // e.g., within 20% of safety stock
        return { text: '注意', className: 'status-low' };
    } else {
        return { text: '正常', className: 'status-ok' };
    }
}
