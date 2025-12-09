document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    registerForm.addEventListener('submit', handleStockUpdate);
});

async function handleStockUpdate(event) {
    event.preventDefault();

    const type = event.target.type.value;
    const sku = event.target.sku.value;
    const quantity = parseInt(event.target.quantity.value, 10);
    const messageArea = document.getElementById('message-area');

    if (quantity <= 0) {
        messageArea.textContent = '数量は1以上で入力してください。';
        messageArea.style.color = 'red';
        return;
    }

    const endpoint = type === 'in' ? '/api/stock/in' : '/api/stock/out';

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sku, quantity }),
        });

        const result = await response.json();

        if (response.ok) {
            messageArea.textContent = '在庫を更新しました。';
            messageArea.style.color = 'green';
            event.target.reset(); // Clear the form
        } else {
            messageArea.textContent = result.message || 'エラーが発生しました。';
            messageArea.style.color = 'red';
        }

    } catch (error) {
        messageArea.textContent = 'サーバーへの接続中にエラーが発生しました。';
        messageArea.style.color = 'red';
    }
}
