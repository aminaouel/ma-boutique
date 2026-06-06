// Initialisation globale du localStorage si inexistant
if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countEl = document.getElementById('cartCount');
    const totalEl = document.getElementById('cartTotal');
    
    let totalItems = 0;
    let totalPrice = 0;
    
    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    if (countEl) countEl.innerText = totalItems;
    if (totalEl) totalEl.innerText = totalPrice.toLocaleString() + " DA";
}

function checkGlobalAuth() {
    const loggedInUser = localStorage.getItem('currentUser');
    const authBtn = document.getElementById('menuAuthBtn');
    
    if (authBtn) {
        if (loggedInUser) {
            authBtn.innerText = "Déconnexion";
            authBtn.onclick = () => {
                localStorage.removeItem('currentUser');
                alert("Vous êtes déconnecté.");
                window.location.reload();
            };
        } else {
            authBtn.innerText = "Connexion";
            authBtn.onclick = () => {
                // S'adapte selon le niveau du dossier courant
                if (window.location.pathname.includes('content/')) {
                    window.location.href = 'login.html';
                } else {
                    window.location.href = 'content/login.html';
                }
            };
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartSummary();
    checkGlobalAuth();
});