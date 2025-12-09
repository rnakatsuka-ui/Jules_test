document.addEventListener('DOMContentLoaded', () => {
    const importantForm = document.getElementById('important-form');
    importantForm.addEventListener('submit', handleImportanceUpdate);
});

async function handleImportanceUpdate(event) {
    event.preventDefault();

    const sku = event.target.sku.value;
    const safety_stock = parseInt(event.target['safety-stock'].value, 10);
    const is_important = event.target['is-important'].checked;
    const messageArea = document.getElementById('message-area');

    if (!sku) {
        messageArea.textContent = 'SKUを入力してください。';
        messageArea.style.color = 'red';
        return;
    }

    if (safety_stock < 0) {
        messageArea.textContent = '安全在庫数は0以上で入力してください。';
        messageArea.style.color = 'red';
        return;
    }

    try {
        const response = await fetch(`/api/products/${sku}/important`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ safety_stock, is_important }),
        });

        const result = await response.json();

        if (response.ok) {
            messageArea.textContent = '重要商品の設定を更新しました。';
            messageArea.style.color = 'green';
            event.target.reset();
        } else {
            messageArea.textContent = result.message || 'エラーが発生しました。';
            messageArea.style.color = 'red';
        }

    } catch (error) {
        messageArea.textContent = 'サーバーへの接続中にエラーが発生しました。';
        messageArea.style.color = 'red';
    }
}
