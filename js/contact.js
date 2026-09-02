// ============================================================
// Travio - Contact Page JavaScript
// ============================================================

const FORMSPREE_CONTACT_ENDPOINT = 'https://formspree.io/f/moeqdbze';

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const name = document.getElementById('contactName')?.value?.trim();
            const email = document.getElementById('contactEmail')?.value?.trim();
            const subject = document.getElementById('contactSubject')?.value?.trim() || 'No subject';
            const message = document.getElementById('contactMessage')?.value?.trim();

            if (!name || !email || !message) {
                showToast('⚠️ Please fill in all required fields', 'warning');
                return;
            }

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton?.textContent || 'Send message';

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Sending...';
            }

            const formData = new FormData();
            formData.append('_subject', 'New Travio contact message');
            formData.append('name', name);
            formData.append('email', email);
            formData.append('subject', subject);
            formData.append('message', message);

            fetch(FORMSPREE_CONTACT_ENDPOINT, {
                method: 'POST',
                body: formData,
                headers: {
                    Accept: 'application/json'
                }
            }).catch(() => {
                showToast('❌ Message could not be sent. Please try again.', 'error');
            });

            showToast('📨 Message sent! We\'ll get back to you soon.', 'success');
            this.reset();

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }
        });
    }
});