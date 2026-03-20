// Desactivamos el envío silencioso (AJAX) temporalmente 
// porque la primera vez de usar FormSubmit requiere que te dirija a una página 
// para confirmar que no eres un robot y mandarte el correo de activación.

/*
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Evita que la página se recargue o cambie de URL
            
            const form = e.target;
            const btn = form.querySelector('button[type="submit"]');
            const originalBtnText = btn.innerHTML;
            
            // Cambiar el texto del botón mientras se envía
            btn.innerHTML = 'Enviando... <i class="fa-solid fa-spinner fa-spin" style="margin-left: 8px;"></i>';
            btn.disabled = true;

            // Enviar datos usando Fetch API (AJAX)
            fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => response.json())
            .then(data => {
                if(data.success || data.success === "true") {
                    alert("¡Gracias! Tu solicitud ha sido enviada con éxito. Nos pondremos en contacto pronto.");
                    form.reset(); 
                } else {
                    alert("Aviso: " + (data.message || "Por favor, verifica el correo de activación que te envió FormSubmit."));
                }
            })
            .catch(error => {
                alert("Hubo un problema al enviar el mensaje. Por favor, intenta de nuevo.");
                console.error("Error al enviar el formulario:", error);
            })
            .finally(() => {
                btn.innerHTML = originalBtnText;
                btn.disabled = false;
            });
        });
    }
});
*/
