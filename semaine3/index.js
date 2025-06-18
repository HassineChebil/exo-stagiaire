// Afficher/Masquer le texte supplémentaire
const toggleBtn = document.getElementById('toggleBtn');
const moreText = document.getElementById('moreText');

toggleBtn.addEventListener('click', function() {
    if (moreText.style.display === 'none') {
        moreText.style.display = 'block';
        toggleBtn.textContent = 'Afficher moins';
    } else {
        moreText.style.display = 'none';
        toggleBtn.textContent = 'Afficher plus';
    }
});

// Affichage du message du formulaire
const form = document.getElementById('messageForm');
const displayMessage = document.getElementById('displayMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Empêche le rechargement de la page
    const message = document.getElementById('message').value;
    displayMessage.textContent = `Vous avez écrit : ${message}`;
    form.reset();
});
