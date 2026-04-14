const pageTranslations = {
  fr: {
    terms_eyebrow: 'Légal',
    terms_page_title: 'Conditions <em>Générales</em>',
    terms_page_sub: "Conditions d'utilisation et cadre légal des services proposés par TC CONSULTING.",
    terms_s1_title: '1. Informations légales',
    terms_s1_intro: 'Ce site est exploité par :',
    terms_s2_title: '2. Services',
    terms_s2_p1: "TC CONSULTING propose des services de conseil informatique, de mise en relation de freelances IT, de coordination de projets et d'accompagnement des entreprises.",
    terms_s2_p2: "TC CONSULTING agit uniquement comme prestataire de conseil et d'intermédiation dans le domaine informatique et ne fournit aucun service financier, bancaire ou d'investissement.",
    terms_s3_title: '3. Utilisation du site',
    terms_s3_p1: "L'utilisateur s'engage à utiliser le site uniquement à des fins légales et professionnelles.",
    terms_s4_title: '4. Responsabilité du client',
    terms_s4_p1: 'Les clients restent responsables des informations fournies et des décisions prises sur la base des prestations réalisées.',
    terms_s5_title: '5. Facturation',
    terms_s5_p1: 'Les prestations sont facturées conformément aux devis ou contrats conclus entre les parties.',
    terms_s6_title: '6. Plateformes tierces',
    terms_s6_p1: "TC CONSULTING peut travailler via des plateformes professionnelles telles que Malt ou Free-Work. La société n'est pas responsable du fonctionnement ou des politiques de ces plateformes.",
    terms_s7_title: '7. Limitation de responsabilité',
    terms_s7_p1: 'TC CONSULTING ne pourra être tenue responsable des pertes indirectes ou décisions commerciales prises par le client.',
    terms_s8_title: '8. Propriété intellectuelle',
    terms_s8_p1: 'Le contenu du site est protégé par les droits de propriété intellectuelle.',
    terms_s9_title: '9. Droit applicable',
    terms_s9_p1: 'Les présentes conditions sont régies par le droit français.',
  },
  en: {
    terms_eyebrow: 'Legal',
    terms_page_title: 'Terms and <em>Conditions</em>',
    terms_page_sub: 'Terms of use and legal framework for services provided by TC CONSULTING.',
    terms_s1_title: '1. Company Information',
    terms_s1_intro: 'This website is operated by:',
    terms_s2_title: '2. Services',
    terms_s2_p1: 'TC CONSULTING provides IT consulting, freelance sourcing, project coordination, and business support services to companies and professionals.',
    terms_s2_p2: 'TC CONSULTING acts solely as a consulting and intermediary service provider in the IT sector and does not provide financial, investment, banking, or custody services.',
    terms_s3_title: '3. Use of the Website',
    terms_s3_p1: 'Users agree to use this website only for lawful business purposes. Any misuse, fraudulent activity, or unlawful use is strictly prohibited.',
    terms_s4_title: '4. Client Responsibility',
    terms_s4_p1: 'Clients remain responsible for the accuracy of the information they provide and for their business decisions based on services delivered.',
    terms_s5_title: '5. Payments and Invoicing',
    terms_s5_p1: 'Services are invoiced based on agreed contracts, quotations, or service agreements. Payment terms are specified within each commercial agreement.',
    terms_s6_title: '6. Third-Party Platforms',
    terms_s6_p1: 'TC CONSULTING may collaborate with external professional platforms such as Malt or Free-Work. CONSULTING IT is not responsible for services, policies, or operations of third-party platforms.',
    terms_s7_title: '7. Limitation of Liability',
    terms_s7_p1: 'TC CONSULTING shall not be liable for indirect damages, business losses, or decisions taken by clients following consulting services.',
    terms_s8_title: '8. Intellectual Property',
    terms_s8_p1: 'All content on this website remains the intellectual property of CONSULTING IT unless otherwise stated.',
    terms_s9_title: '9. Governing Law',
    terms_s9_p1: 'These terms are governed by French law. Any dispute shall fall under the jurisdiction of French courts.',
  }
};

if (typeof translations !== 'undefined') {
  Object.keys(pageTranslations).forEach(lang => {
    if (translations[lang]) Object.assign(translations[lang], pageTranslations[lang]);
  });
  applyLanguage(localStorage.getItem('site-language') || 'fr');
}