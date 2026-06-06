// Base utilisateur simulée côté client
const staticUsers = [
    { email: "amina@mail.com", password: "password123", name: "Amina" }
];

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authMessage = document.getElementById('auth-message');

// Bascule d'onglets corrigée
document.getElementById('tab-login')?.addEventListener('click', function() {
    document.getElementById('tab-register').classList.remove('active');
    this.classList.add('active');
    registerForm.classList.remove('active');
    loginForm.classList.add('active');
});

document.getElementById('tab-register')?.addEventListener('click', function() {
    document.getElementById('tab-login').classList.remove('active');
    this.classList.add('active');
    loginForm.classList.remove('active');
    registerForm.classList.add('active');
});

// Validation Connexion
loginForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value;

    const user = staticUsers.find(u => u.email === email && u.password === pass);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        authMessage.style.color = "green";
        authMessage.innerText = `Connexion réussie ! Bienvenue ${user.name} ✨`;
        setTimeout(() => window.location.href = '../index.html', 1500);
    } else {
        authMessage.style.color = "red";
        authMessage.innerText = "Identifiants incorrects.";
    }
});

// Validation Inscription avec Expressions Régulières (RegEx)
registerForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const pass = document.getElementById('reg-password').value;

    // RegEx : Uniquement des lettres pour le nom
    const nameRegex = /^[a-zA-ZÀ-ÿ\s\-]{2,30}$/;
    // RegEx : Numéro algérien valide (Mobilis, Djezzy, Ooredoo ou Fixe)
    const phoneRegex = /^(05|06|07|02)[0-9]{8}$/;

    if (!nameRegex.test(name)) {
        authMessage.style.color = "red";
        authMessage.innerText = "Nom invalide (lettres uniquement, entre 2 et 30 caractères).";
        return;
    }
    if (!phoneRegex.test(phone)) {
        authMessage.style.color = "red";
        authMessage.innerText = "Numéro de téléphone algérien invalide (ex: 0550XXXXXX).";
        return;
    }
    if (pass.length < 6) {
        authMessage.style.color = "red";
        authMessage.innerText = "Le mot de passe doit faire au moins 6 caractères.";
        return;
    }

    // Succès de l'authentification simulée
    const newUser = { email, password: pass, name };
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    authMessage.style.color = "green";
    authMessage.innerText = "Compte créé avec succès ! 🛍️";
    setTimeout(() => window.location.href = '../index.html', 1500);
});