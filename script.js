// Sistema de Avaliações
const stars = document.querySelectorAll('.star');
const ratingText = document.querySelector('.rating-text');
const submitReviewBtn = document.getElementById('submitReview');
const reviewsContainer = document.getElementById('reviewsContainer');

let currentRating = 0;

// Adicionar eventos às estrelas
stars.forEach(star => {
    star.addEventListener('click', () => {
        const value = parseInt(star.getAttribute('data-value'));
        currentRating = value;
        
        // Atualizar visual das estrelas
        stars.forEach(s => {
            if (parseInt(s.getAttribute('data-value')) <= value) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
        
        // Atualizar texto
        const ratingTexts = [
            'Péssimo',
            'Ruim',
            'Regular',
            'Bom',
            'Excelente'
        ];
        ratingText.textContent = ratingTexts[value - 1];
    });
    
    // Efeito hover
    star.addEventListener('mouseover', () => {
        const value = parseInt(star.getAttribute('data-value'));
        
        stars.forEach(s => {
            if (parseInt(s.getAttribute('data-value')) <= value) {
                s.style.color = '#ffc107';
            } else {
                s.style.color = '#ddd';
            }
        });
    });
    
    star.addEventListener('mouseout', () => {
        stars.forEach(s => {
            if (parseInt(s.getAttribute('data-value')) > currentRating) {
                s.style.color = '#ddd';
            }
        });
    });
});

// Carregar avaliações do localStorage
function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    reviewsContainer.innerHTML = '';
    
    if (reviews.length === 0) {
        reviewsContainer.innerHTML = `
            <div class="empty-reviews">
                <i class="fas fa-comments"></i>
                <h3>Nenhuma avaliação ainda</h3>
                <p>Seja o primeiro a avaliar nossos serviços!</p>
            </div>
        `;
        return;
    }
    
    // Ordenar por data (mais recente primeiro)
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    reviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-item';
        
        const starsHtml = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const formattedDate = formatDate(review.date);
        
        reviewElement.innerHTML = `
            <div class="review-stars">${starsHtml}</div>
            ${review.comment ? `<p>${review.comment}</p>` : '<p>Avaliação sem comentário.</p>'}
            <span class="review-author">- ${review.name || 'Anônimo'} • ${formattedDate}</span>
        `;
        
        reviewsContainer.appendChild(reviewElement);
    });
}

// Formatar data
function formatDate(dateString) {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('pt-BR', options);
}

// Enviar avaliação
submitReviewBtn.addEventListener('click', () => {
    if (currentRating === 0) {
        alert('Por favor, selecione uma avaliação com as estrelas.');
        return;
    }
    
    const name = document.getElementById('reviewerName').value.trim();
    const comment = document.getElementById('reviewComment').value.trim();
    
    const review = {
        rating: currentRating,
        name: name || null,
        comment: comment || null,
        date: new Date().toISOString()
    };
    
    // Salvar no localStorage
    const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    reviews.push(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    // Recarregar avaliações
    loadReviews();
    
    // Limpar formulário
    document.getElementById('reviewerName').value = '';
    document.getElementById('reviewComment').value = '';
    stars.forEach(star => {
        star.classList.remove('active');
        star.style.color = '#ddd';
    });
    ratingText.textContent = 'Clique nas estrelas para avaliar';
    currentRating = 0;
    
    // Feedback visual
    const originalText = submitReviewBtn.textContent;
    submitReviewBtn.textContent = '✓ Avaliação Enviada!';
    submitReviewBtn.style.background = '#27ae60';
    
    setTimeout(() => {
        submitReviewBtn.textContent = originalText;
        submitReviewBtn.style.background = '';
    }, 3000);
});

// Formulário de Orçamento
document.getElementById('budgetForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const serviceType = document.getElementById('serviceType').value;
    const message = document.getElementById('message').value;
    
    // Criar mensagem para WhatsApp
    const serviceTypes = {
        'combate-incendio': 'Combate a Incêndio',
        'hidraulica': 'Hidráulica',
        'manutencao': 'Manutenção',
        'vistoria': 'Vistoria/Laudo'
    };
    
    const serviceName = serviceTypes[serviceType] || serviceType;
    
    const whatsappMessage = `Olá! Gostaria de solicitar um orçamento.\n\n*Informações:*\nNome: ${name