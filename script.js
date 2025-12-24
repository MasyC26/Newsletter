// Sélection des éléments du DOM
const form = document.querySelector('form');
const emailInput = document.getElementById('email');
const formGroup = document.querySelector('.form-group');
const errorMessage = document.querySelector('.error-message');
const successModal = document.getElementById('success-modal');
const dismissBtn = document.getElementById('dismiss-btn');
const userEmailSpan = document.getElementById('user-email');
const mainContainer = document.getElementById('container');

// Fonction pour valider le format de l'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Fonction pour afficher l'erreur
function showError() {
    emailInput.classList.add('error');
    formGroup.classList.add('error');
    errorMessage.style.display = 'block';
}

// Fonction pour enlever l'erreur
function removeError() {
    emailInput.classList.remove('error');
    formGroup.classList.remove('error');
    errorMessage.style.display = 'none';
}

// Fonction pour afficher le modal de succès
function showSuccessModal(email) {
    userEmailSpan.textContent = email;
    mainContainer.style.display = 'none';
    successModal.style.display = 'flex';
}

// Fonction pour fermer le modal de succès
function closeSuccessModal() {
    successModal.style.display = 'none';
    mainContainer.style.display = 'flex';
    form.reset(); // Réinitialiser le formulaire
}

// Validation en temps réel pendant la saisie
emailInput.addEventListener('input', function() {
    const emailValue = this.value.trim();
    
    // Si l'email n'est pas vide et n'est pas valide, afficher l'erreur
    if (emailValue !== '' && !isValidEmail(emailValue)) {
        showError();
    } else if (emailValue === '') {
        // Si le champ est vidé pendant la saisie, enlever l'erreur
        removeError();
    } else {
        // Si l'email est valide, enlever l'erreur
        removeError();
    }
});

// Validation à la soumission du formulaire
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Empêcher la soumission par défaut
    
    const emailValue = emailInput.value.trim();
    
    // Vérifier si le champ est vide ou invalide
    if (emailValue === '' || !isValidEmail(emailValue)) {
        showError();
        return false;
    }
    
    // Si tout est valide, enlever l'erreur et afficher le modal de succès
    removeError();
    showSuccessModal(emailValue);
});

// Fermer le modal quand on clique sur "Dismiss message"
dismissBtn.addEventListener('click', closeSuccessModal);

// Optionnel: Fermer le modal en cliquant en dehors
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        closeSuccessModal();
    }
});
