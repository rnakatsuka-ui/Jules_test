document.addEventListener('DOMContentLoaded', () => {
    const masterForm = document.getElementById('master-form');
    masterForm.addEventListener('submit', handleMasterRegistration);
});

async function handleMasterRegistration(event) {
    event.preventDefault();

    const sku = event.target.sku.value;
    const name = event.target.name.value;
    const category = event.target.category.value;
    const safety_stock = parseInt(event.target['safety-stock'].value, 10);
    const is_important = event.target['is-important'].checked;
    const messageArea = document.getElementById('message-area');

    if (!sku || !name || !category) {
        messageArea.textContent = 'SKU、品名、カテゴリは必須です。';
        messageArea.style.color = 'red';
        return;
    }
     if (safety_stock < 0) {
        messageArea.textContent = '安全在庫数は0以上で入力してください。';
        messageArea.style.color = 'red';
        return;
    }

    try {
        const response = await fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sku, name, category, safety_stock, is_important }),
        });

        const result = await response.json();

        if (response.ok) {
            messageArea.textContent = '新しい商品を登録しました。';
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
