// ── LEGAL PAGE TRANSLATIONS ──
const pageTranslations = {
  fr: {
    legal_eyebrow: 'Légal',
    legal_page_title: 'Mentions <em>Légales</em>',
    legal_page_sub: "Informations légales concernant l'exploitation du site.",
    legal_pages_label: 'Pages légales',
    legal_email_label: 'Email',
    legal_site_label: 'Site',
    legal_s1_title: 'Éditeur du site',
    legal_s1_intro: 'Le présent site est édité par :',
    legal_s2_title: 'Activité',
    legal_s2_p1: "TC CONSULTING propose des services de conseil informatique, de mise en relation de freelances IT, de coordination de projets et d'accompagnement des entreprises.",
    legal_s2_p2: "La société agit uniquement comme prestataire de conseil et d'intermédiation et ne fournit aucun service financier, bancaire, d'investissement ou de conservation d'actifs.",
    legal_s3_title: 'Hébergement',
    legal_s3_intro: 'Le site est hébergé par :',
    legal_s4_title: 'Propriété intellectuelle',
    legal_s4_p1: "L'ensemble des contenus présents sur ce site (textes, visuels, logos, design) est la propriété de CONSULTING IT sauf mention contraire.",
    legal_s4_p2: 'Toute reproduction sans autorisation est interdite.',
    legal_s5_title: 'Responsabilité',
    legal_s5_p1: "TC CONSULTING s'efforce d'assurer l'exactitude des informations publiées mais ne peut garantir leur exhaustivité ou disponibilité permanente.",
    legal_s6_title: 'Droit applicable',
    legal_s6_p1: 'Le présent site est soumis au droit français.',
  },
  en: {
    legal_eyebrow: 'Legal',
    legal_page_title: 'Legal <em>Notice</em>',
    legal_page_sub: 'Legal information regarding the operation of the website.',
    legal_pages_label: 'Legal pages',
    legal_email_label: 'Email',
    legal_site_label: 'Website',
    legal_s1_title: 'Website Publisher',
    legal_s1_intro: 'This website is published by:',
    legal_s2_title: 'Business Activity',
    legal_s2_p1: 'TC CONSULTING provides IT consulting, freelance sourcing, project coordination, and business support services for companies and professionals.',
    legal_s2_p2: 'The company operates exclusively as a consulting and intermediary service provider and does not provide financial, banking, investment, or custody services.',
    legal_s3_title: 'Website Hosting',
    legal_s3_intro: 'The website is hosted by:',
    legal_s4_title: 'Intellectual Property',
    legal_s4_p1: 'All content available on this website, including text, graphics, logos, and design elements, is the property of CONSULTING IT unless otherwise stated.',
    legal_s4_p2: 'Any reproduction without prior authorization is prohibited.',
    legal_s5_title: 'Liability',
    legal_s5_p1: 'TC CONSULTING makes reasonable efforts to ensure the accuracy of information published on this website but cannot guarantee completeness or permanent availability.',
    legal_s6_title: 'Applicable Law',
    legal_s6_p1: 'This website is governed by French law.',
  }
};

if (typeof translations !== 'undefined') {
  Object.keys(pageTranslations).forEach(lang => {
    if (translations[lang]) Object.assign(translations[lang], pageTranslations[lang]);
  });
  applyLanguage(localStorage.getItem('site-language') || 'fr');
}