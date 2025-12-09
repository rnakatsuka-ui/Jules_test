document.addEventListener('DOMContentLoaded', () => {
    generateNavigation();
});

function generateNavigation() {
    const user = getUser();
    if (!user) return;

    const navElement = document.getElementById('main-nav');
    if (!navElement) return;

    const role = user.role;
    let navLinks = `
        <ul>
            <li><a href="/summary.html">在庫サマリー</a></li>
    `;

    if (role === 'clerk') {
        navLinks += `<li><a href="/register.html">入出庫登録</a></li>`;
    }
    if (role === 'leader') {
        navLinks += `<li><a href="/important.html">重要商品設定</a></li>`;
    }
    if (role === 'admin') {
        navLinks += `<li><a href="/master.html">商品マスタ登録</a></li>`;
    }

    navLinks += `<li><button id="logout-btn" class="btn">ログアウト</button></li>`;
    navLinks += `</ul>`;

    navElement.innerHTML = navLinks;

    // After generating the button, we need to set up its event listener
    setupLogout();
}
