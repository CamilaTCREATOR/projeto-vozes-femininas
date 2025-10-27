export function initNominateFormValidation() {
    const form = document.getElementById('nominate-form');
    
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        clearErrors();

        let isValid = true;
        
        const name = form.name.value.trim();
        const field = form.field.value.trim();
        const reason = form.reason.value.trim();

        if (name.length < 2) {
            showError('name-error', 'O nome é obrigatório.');
            isValid = false;
        }

        if (field.length < 3) {
            showError('field-error', 'A área de atuação é obrigatória.');
            isValid = false;
        }

        if (reason.length < 15) {
            showError('reason-error', 'A justificativa precisa ter pelo menos 15 caracteres.');
            isValid = false;
        }

        if (isValid) {
            alert('Obrigada pela sua indicação! Ela será analisada.');
            form.reset();
            window.location.hash = '#/';
        }
    });
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;

    const inputElement = document.getElementById(elementId.split('-')[0]);
    if (inputElement) {
        inputElement.classList.add('input-error');
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
}