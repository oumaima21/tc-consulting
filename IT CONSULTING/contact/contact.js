/* ══════════════════════════════════════════
   CONTACT PAGE — contact.js
   Merges page translations into shared
   translations object, handles form submit.
══════════════════════════════════════════ */

const contactTranslations = {
  fr: {
    contact_title: 'Des questions sur <em>vos projets\u00a0IT</em><br />',
    contact_sub: "Notre équipe est là pour vous guider à chaque étape. N'hésitez pas à nous contacter dès aujourd'hui, nous sommes à votre disposition par simple appel ou clic !",
    contact_name_label: 'Nom complet',
    contact_name_ph: 'Nom complet',
    contact_email_label: 'Email',
    contact_email_ph: 'ex: contact@entreprise.com',
    contact_msg_label: 'Décrivez votre besoin',
    contact_msg_ph: 'Objectif, contexte, délais, contraintes…',
    contact_submit: 'Envoyer le message',
    contact_success: '✓ Message envoyé ! Nous vous répondrons dans les 24–48h.',
    contact_error: 'Veuillez remplir tous les champs obligatoires.',
    contact_info_title: 'Contact',
    contact_email_lbl: 'Email',
    contact_phone_lbl: 'Téléphone',
    contact_why_title: 'Pourquoi nous contacter',
    contact_why1_title: 'Réponse rapide',
    contact_why1_text: 'Retour sous 24–48h ouvrées.',
    contact_why2_title: 'Expertise',
    contact_why2_text: 'Conseils clairs + solutions sur mesure.',
    contact_why3_title: 'Disponibilité',
    contact_why3_text: 'Une équipe dédiée à votre succès.',
  },
  en: {
    contact_title: 'Questions about <em>your IT projects</em><br />',
    contact_sub: 'Our team is here to guide you at every step. Don\'t hesitate to reach out today — we\'re available by phone or email.',
    contact_name_label: 'Full name',
    contact_name_ph: 'Full Name',
    contact_email_label: 'Email',
    contact_email_ph: 'ex: contact@company.com',
    contact_msg_label: 'Describe your need',
    contact_msg_ph: 'Goal, context, deadlines, constraints…',
    contact_submit: 'Send message',
    contact_success: '✓ Message sent! We\'ll get back to you within 24–48h.',
    contact_error: 'Please fill in all required fields.',
    contact_info_title: 'Contact',
    contact_email_lbl: 'Email',
    contact_phone_lbl: 'Phone',
    contact_why_title: 'Why contact us',
    contact_why1_title: 'Fast response',
    contact_why1_text: 'Reply within 24–48 business hours.',
    contact_why2_title: 'Expertise',
    contact_why2_text: 'Clear advice + tailored solutions.',
    contact_why3_title: 'Availability',
    contact_why3_text: 'A dedicated team for your success.',
  }
};

// Merge into shared translations and re-apply language
(function initContactPage() {
  if (typeof translations !== 'undefined') {
    Object.keys(contactTranslations).forEach(lang => {
      if (translations[lang]) Object.assign(translations[lang], contactTranslations[lang]);
    });
    const lang = localStorage.getItem('site-language') || 'fr';
    if (typeof applyLanguage === 'function') applyLanguage(lang);
  }

  // Also update placeholders on language change
  const origToggle = window._langToggleHandler;
  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      setTimeout(() => {
        const cur = localStorage.getItem('site-language') || 'fr';
        // placeholders with data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
          const key = el.getAttribute('data-i18n-placeholder');
          if (translations[cur] && translations[cur][key]) {
            el.placeholder = translations[cur][key];
          }
        });
      }, 50);
    });
  }
})();

// ── FORM VALIDATION & SUBMIT ──
document.addEventListener('DOMContentLoaded', () => {
  const btn     = document.getElementById('contactSubmit');
  const success = document.getElementById('formSuccess');
  const error   = document.getElementById('formError');

  if (!btn) return;

  btn.addEventListener('click', () => {
    const name  = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg   = document.getElementById('contactMsg').value.trim();

    success.classList.remove('show');
    error.classList.remove('show');

    if (!name || !email || !msg) {
      error.classList.add('show');
      return;
    }

    // Simulate send (replace with real fetch/FormData as needed)
    btn.disabled = true;
    btn.style.opacity = '0.7';
    setTimeout(() => {
      document.getElementById('contactName').value = '';
      document.getElementById('contactEmail').value = '';
      document.getElementById('contactMsg').value = '';
      btn.disabled = false;
      btn.style.opacity = '';
      success.classList.add('show');
    }, 900);
  });
});