document.addEventListener('DOMContentLoaded', () => {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const proposalCard = document.getElementById('proposal-card');
    const successCard = document.getElementById('success-card');
    const btnCopy = document.getElementById('btn-copy');
    const discordUsername = document.getElementById('discord-username');
    const copiedTooltip = document.getElementById('copied-tooltip');
    const confettiContainer = document.getElementById('confetti-container');

    // Lógica para mover el botón "No" (Esquivar cursor)
    function moveButton(event) {
        // Asegurar que el botón tenga la clase runaway para activar posicionamiento fijo
        if (!btnNo.classList.contains('runaway')) {
            btnNo.classList.add('runaway');
        }

        const btnWidth = btnNo.offsetWidth || 120;
        const btnHeight = btnNo.offsetHeight || 45;

        // Calcular el área segura dentro del viewport (con 25px de margen)
        const margin = 25;
        const maxX = window.innerWidth - btnWidth - margin * 2;
        const maxY = window.innerHeight - btnHeight - margin * 2;

        let newX, newY;
        let isTooClose = true;
        let attempts = 0;

        // Intentar buscar una posición que no esté justo encima de la interacción actual
        const cursorX = event ? (event.clientX || (event.touches && event.touches[0] ? event.touches[0].clientX : null)) : null;
        const cursorY = event ? (event.clientY || (event.touches && event.touches[0] ? event.touches[0].clientY : null)) : null;

        while (isTooClose && attempts < 15) {
            newX = Math.max(margin, Math.floor(Math.random() * maxX)) + margin;
            newY = Math.max(margin, Math.floor(Math.random() * maxY)) + margin;
            attempts++;

            if (cursorX === null || cursorY === null) {
                isTooClose = false;
            } else {
                // Calcular distancia euclidiana entre el cursor y el centro del nuevo botón
                const distance = Math.hypot(newX + btnWidth/2 - cursorX, newY + btnHeight/2 - cursorY);
                if (distance > 120) { // Distancia mínima de seguridad de 120px
                    isTooClose = false;
                }
            }
        }

        // Aplicar las nuevas coordenadas de escape
        btnNo.style.left = `${newX}px`;
        btnNo.style.top = `${newY}px`;
    }

    function handleNoInteraction(event) {
        event.preventDefault();
        moveButton(event);
    }

    // Eventos para esquivar cuando intenta hacer clic o pulsar (para móviles y escritorio)
    btnNo.addEventListener('pointerdown', handleNoInteraction);
    btnNo.addEventListener('click', handleNoInteraction);

    // Lógica al hacer clic en "Sí"
    btnYes.addEventListener('click', () => {
        // Efecto de desvanecimiento de la tarjeta de propuesta
        proposalCard.style.opacity = '0';
        proposalCard.style.transform = 'translateY(-20px) scale(0.95)';

        setTimeout(() => {
            proposalCard.style.display = 'none';
            
            // Mostrar la tarjeta de éxito con efecto de entrada suave
            successCard.style.display = 'block';
            successCard.style.opacity = '0';
            successCard.style.transform = 'translateY(20px) scale(0.95)';
            
            // Forzar reflow para la transición
            successCard.offsetHeight; 
            
            successCard.style.opacity = '1';
            successCard.style.transform = 'translateY(0) scale(1)';
            
            // Iniciar la lluvia de confeti
            startConfetti();
        }, 400);
    });

    // Copiar usuario de Discord al portapapeles
    btnCopy.addEventListener('click', () => {
        const textToCopy = discordUsername.textContent.trim();
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Mostrar tooltip de éxito
            copiedTooltip.classList.add('show');
            
            // Animación visual del botón al copiar
            btnCopy.style.transform = 'scale(0.9)';
            setTimeout(() => {
                btnCopy.style.transform = 'scale(1)';
            }, 100);

            // Ocultar tooltip después de 2.5 segundos
            setTimeout(() => {
                copiedTooltip.classList.remove('show');
            }, 2500);
        }).catch(err => {
            console.error('Error al copiar al portapapeles: ', err);
        });
    });

    // Generador de Confeti Autocontenido
    function startConfetti() {
        const colors = [
            '#ff6b8b', // Rosa
            '#ff4771', // Rosa oscuro
            '#6c5ce7', // Morado
            '#a29bfe', // Lavanda
            '#fd79a8', // Chicle
            '#ffeaa7', // Amarillo pastel
            '#55efc4', // Menta
            '#74b9ff', // Celeste
            '#ff7675'  // Coral
        ];
        
        // Crear oleadas de confeti durante 4 segundos
        const confettiInterval = setInterval(() => {
            for (let i = 0; i < 6; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                
                // Color aleatorio de la paleta
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                // Posición horizontal de inicio aleatoria
                const left = Math.random() * 100 + 'vw';
                
                // Tamaño aleatorio del confeti (entre 6px y 14px)
                const size = Math.random() * 8 + 6 + 'px';
                
                // Duración y retraso de la animación
                const duration = Math.random() * 2 + 1.8 + 's';
                const delay = Math.random() * 0.5 + 's';
                
                confetti.style.backgroundColor = color;
                confetti.style.left = left;
                confetti.style.width = size;
                confetti.style.height = size;
                confetti.style.animationDuration = duration;
                confetti.style.animationDelay = delay;
                
                // Forma aleatoria (50% circular, 50% rectangular)
                if (Math.random() > 0.5) {
                    confetti.style.borderRadius = '50%';
                }
                
                confettiContainer.appendChild(confetti);
                
                // Eliminar el elemento del DOM una vez termine la animación
                setTimeout(() => {
                    confetti.remove();
                }, (parseFloat(duration) + parseFloat(delay)) * 1000);
            }
        }, 120);
        
        // Detener la generación de nuevas partículas tras 4.5 segundos
        setTimeout(() => {
            clearInterval(confettiInterval);
        }, 4500);
    }
});
