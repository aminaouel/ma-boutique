document.addEventListener('DOMContentLoaded', () => {
    const summaryField = document.getElementById('order-summary');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        if (summaryField) summaryField.value = "Votre panier est vide. Veuillez ajouter des produits.";
    } else {
        let text = "";
        let total = 0;
        cart.forEach(item => {
            text += `- ${item.name} (x${item.quantity}) : ${item.price * item.quantity} DA\n`;
            total += item.price * item.quantity;
        });
        text += `TOTAL À PAYER : ${total} DA`;
        if (summaryField) summaryField.value = text;
    }
});

document.getElementById('order-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const orderMessage = document.getElementById('order-message');
    const phone = document.getElementById('order-phone').value.trim();
    
    const phoneRegex = /^(05|06|07|02)[0-9]{8}$/;

    if (!phoneRegex.test(phone)) {
        orderMessage.style.color = "red";
        orderMessage.innerText = "Numéro de téléphone invalide.";
        return;
    }

    orderMessage.style.color = "green";
    orderMessage.innerText = "Commande validée avec succès ! Merci pour votre achat. ✨";
    
    // Nettoyage après achat
    localStorage.setItem('cart', JSON.stringify([]));
    setTimeout(() => window.location.href = 'produits.html', 2000);
});