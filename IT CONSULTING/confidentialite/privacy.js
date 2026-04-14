const pageTranslations = {
  fr: {
    priv_eyebrow: 'Légal',
    priv_page_title: 'Politique de <em>Confidentialité</em>',
    priv_page_sub: "CONSULTING IT s'engage à protéger vos données personnelles conformément au RGPD.",
    priv_s1_title: 'Données collectées',
    priv_s1_l1: 'Nom',
    priv_s1_l2: 'Email',
    priv_s1_l3: 'Téléphone',
    priv_s1_l4: 'Informations professionnelles',
    priv_s1_l5: 'Données de facturation',
    priv_s2_title: 'Finalités',
    priv_s2_l1: 'Réponse aux demandes',
    priv_s2_l2: 'Exécution des services',
    priv_s2_l3: 'Gestion contractuelle et facturation',
    priv_s2_l4: 'Obligations légales',
    priv_s3_title: 'Base légale',
    priv_s3_p1: 'Consentement, exécution contractuelle et obligations légales.',
    priv_s4_title: 'Partage des données',
    priv_s4_p1: 'Les données peuvent être transmises à des partenaires professionnels uniquement lorsque nécessaire.',
    priv_s4_p2: 'TC CONSULTING ne vend aucune donnée personnelle.',
    priv_s5_title: 'Durée de conservation',
    priv_s5_p1: 'Les données sont conservées uniquement pour la durée nécessaire aux obligations légales et contractuelles.',
    priv_s6_title: 'Droits',
    priv_s6_p1: 'Vous pouvez demander l\'accès, la modification ou la suppression de vos données à : <a href="mailto:direction@tc-consulting.tech?subject=Consulting IT Inquiry">direction@tc-consulting.tech</a>',
    priv_s7_title: 'Sécurité',
    priv_s7_p1: 'Des mesures techniques raisonnables sont mises en place pour protéger les données.',
  },
  en: {
    priv_eyebrow: 'Legal',
    priv_page_title: 'Privacy <em>Policy</em>',
    priv_page_sub: 'CONSULTING IT respects your privacy and is committed to protecting personal data in accordance with GDPR regulations.',
    priv_s1_title: 'Data collected',
    priv_s1_l1: 'Name',
    priv_s1_l2: 'Email address',
    priv_s1_l3: 'Phone number',
    priv_s1_l4: 'Professional information',
    priv_s1_l5: 'Billing information',
    priv_s2_title: 'Purpose',
    priv_s2_l1: 'Respond to inquiries',
    priv_s2_l2: 'Provide services',
    priv_s2_l3: 'Manage contracts and invoicing',
    priv_s2_l4: 'Legal compliance',
    priv_s3_title: 'Legal basis',
    priv_s3_p1: 'Processing is based on consent, contractual necessity, and legal obligations.',
    priv_s4_title: 'Data sharing',
    priv_s4_p1: 'Data may be shared with professional partners or service providers strictly when necessary.',
    priv_s4_p2: 'TC CONSULTING does not sell personal data.',
    priv_s5_title: 'Data retention',
    priv_s5_p1: 'Data is retained only as long as necessary for contractual and legal obligations.',
    priv_s6_title: 'User rights',
    priv_s6_p1: 'Users may request access, correction, or deletion of their data by contacting: <a href="mailto:direction@tc-consulting.tech?subject=Consulting IT Inquiry">direction@tc-consulting.tech</a>',
    priv_s7_title: 'Security',
    priv_s7_p1: 'Reasonable technical and organizational measures are implemented to protect data.',
  }
};

if (typeof translations !== 'undefined') {
  Object.keys(pageTranslations).forEach(lang => {
    if (translations[lang]) Object.assign(translations[lang], pageTranslations[lang]);
  });
  applyLanguage(localStorage.getItem('site-language') || 'fr');
}