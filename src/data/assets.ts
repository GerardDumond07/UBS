import heroFrankfurtImg from '../assets/images/hero_ubs_frankfurt_1794669443615.jpg';
import wealthAdvisoryImg from '../assets/images/card_wealth_advisory_1794669445158.jpg';
import investmentBankingImg from '../assets/images/card_investment_banking_1794669444675.jpg';
import assetManagementImg from '../assets/images/card_asset_management_1794669445248.jpg';

export const THEME_IMAGES = {
  heroFrankfurt: {
    src: heroFrankfurtImg,
    alt: 'Centre financier européen au crépuscule, architecture bancaire privée UBS',
    title: 'Zurich · Centre Financier Suisse',
  },
  wealthAdvisory: {
    src: wealthAdvisoryImg,
    alt: 'Salon de conseil en gestion patrimoniale privée avec vue sur le quartier financier',
    title: 'Gestion de Fortune Privée',
  },
  investmentBanking: {
    src: investmentBankingImg,
    alt: 'Atrium de verre et salle de conseil de banque d’investissement',
    title: 'Banque d’Investissement & Marchés',
  },
  assetManagement: {
    src: assetManagementImg,
    alt: 'Architecture minimaliste en acier brossé, pierre calcaire et verre dépoli',
    title: 'Gestion d’Actifs Institutionnelle',
  },
} as const;
