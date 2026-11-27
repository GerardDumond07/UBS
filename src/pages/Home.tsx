import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe2, Lock, TrendingUp, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { THEME_IMAGES } from '../data/assets';
import { ThemeImage } from '../components/ThemeImage';

interface DivisionItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  image: { src: string; alt: string; title: string };
}

const DIVISIONS: DivisionItem[] = [
  {
    id: 'fortune',
    index: '01.',
    title: 'Gestion de Fortune Privée',
    subtitle: 'Zurich · Genève · Bâle',
    summary:
      'Structuration patrimoniale sur mesure, planification successorale transfrontalière et mandats discrétionnaires pour clients privés et family offices.',
    details: [
      'Allocation multi-devises EUR / CHF dédiée aux patrimoines européens',
      'Conseillers seniors dédiés avec revue trimestrielle des risques',
      'Accès privilégié aux marchés privés et obligations souveraines',
    ],
    image: THEME_IMAGES.wealthAdvisory,
  },
  {
    id: 'investment',
    index: '02.',
    title: 'Banque d’Investissement',
    subtitle: 'Marchés de Capitaux · Fusions & Acquisitions',
    summary:
      'Conseil stratégique, financements structurés et exécution institutionnelle pour entreprises allemandes du Mittelstand et grands groupes.',
    details: [
      'Couverture de change et gestion des taux d’intérêt européens',
      'Accompagnement M&A et levées de dette obligataire',
      'Recherche macroéconomique directe depuis Zurich et Genève',
    ],
    image: THEME_IMAGES.investmentBanking,
  },
  {
    id: 'assets',
    index: '03.',
    title: 'Gestion d’Actifs',
    subtitle: 'Mandats Institutionnels & Durables',
    summary:
      'Solutions d’investissement disciplinées intégrant gestion active, stratégies indicielles et critères ESG européens de référence.',
    details: [
      'Portefeuilles obligataires européens à haute qualité de crédit',
      'Stratégies d’infrastructure et transition énergétique',
      'Reporting transparent conforme aux normes SFDR',
    ],
    image: THEME_IMAGES.assetManagement,
  },
];

export function Home() {
  const [selectedDivision, setSelectedDivision] = useState<DivisionItem | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Gestion de Fortune Privée');
  const [contactMessage, setContactMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.includes('@') || !contactMessage.trim()) {
      setFormError('Veuillez renseigner un nom, une adresse e-mail valide et votre message.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col bg-[#F8F9FA]">
      {/* Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#111317] text-white overflow-hidden">
        <ThemeImage
          src={THEME_IMAGES.heroFrankfurt.src}
          alt={THEME_IMAGES.heroFrankfurt.alt}
          fallbackTitle={THEME_IMAGES.heroFrankfurt.title}
          className="absolute inset-0 w-full h-full"
          imgClassName="object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111317]/92 via-[#111317]/72 to-[#111317]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-neutral-300 mb-4 flex items-center gap-2">
              <span>UBS · Suisse 🇨🇭</span>
              <span aria-hidden="true">·</span>
              <span>Zurich &amp; Genève</span>
            </p>
            <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] [text-wrap:balance] mb-6">
              La gestion patrimoniale au cœur de l’Europe
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl mb-8">
              Accompagnement privé, solutions de trésorerie multi-devises et conseil institutionnel fondés sur la rigueur bancaire suisse en Allemagne.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/login"
                className="inline-flex items-center gap-2.5 bg-[#E60000] text-white px-6 py-3.5 rounded-lg hover:bg-[#C20000] transition-colors duration-150 font-medium text-base whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Accéder à votre espace</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#divisions"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 text-white hover:bg-white/10 transition-colors duration-150 font-medium text-base whitespace-nowrap shrink-0"
              >
                Découvrir nos pôles
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Institutional Proof Strip */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200">
            <div className="py-7 lg:pr-8">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#111317] tabular-nums">160+ ans</p>
              <p className="text-sm text-neutral-600 mt-1">Tradition bancaire helvétique</p>
            </div>
            <div className="py-7 pl-6 lg:px-8">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#111317] tabular-nums">Zurich</p>
              <p className="text-sm text-neutral-600 mt-1">Siège suisse UBS Switzerland AG</p>
            </div>
            <div className="py-7 lg:px-8">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#111317] tabular-nums">50+ pays</p>
              <p className="text-sm text-neutral-600 mt-1">Couverture patrimoniale mondiale</p>
            </div>
            <div className="py-7 pl-6 lg:pl-8">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#111317] tabular-nums">EUR · CHF</p>
              <p className="text-sm text-neutral-600 mt-1">Comptes privés et conservation sécurisée</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Divisions Asymmetric Bento Grid */}
      <section id="divisions" className="py-20 lg:py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#E60000] mb-2">Domaines d’expertise</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111317] tracking-tight [text-wrap:balance]">
              Trois pôles intégrés au service de votre capital
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Primary Card (01. Gestion de Fortune) */}
            <article
              id="fortune"
              className="lg:col-span-7 bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col group"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ThemeImage
                  src={DIVISIONS[0].image.src}
                  alt={DIVISIONS[0].image.alt}
                  fallbackTitle={DIVISIONS[0].image.title}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mb-3">
                    <span className="font-mono font-medium text-[#111317]">{DIVISIONS[0].index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{DIVISIONS[0].subtitle}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#111317] mb-3">
                    {DIVISIONS[0].title}
                  </h3>
                  <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-6">
                    {DIVISIONS[0].summary}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedDivision(DIVISIONS[0])}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#E60000] hover:text-[#C20000] transition-colors cursor-pointer"
                  >
                    <span>Examiner le mandat</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Right Column: Stacked Secondary Cards (02 & 03) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {DIVISIONS.slice(1).map((division) => (
                <article
                  key={division.id}
                  className="bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col sm:flex-row lg:flex-col flex-1 group"
                >
                  <div className="sm:w-2/5 lg:w-full aspect-[4/3] lg:aspect-[16/9] overflow-hidden shrink-0">
                    <ThemeImage
                      src={division.image.src}
                      alt={division.image.alt}
                      fallbackTitle={division.image.title}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                        <span className="font-mono font-medium text-[#111317]">{division.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{division.subtitle}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#111317] mb-2">
                        {division.title}
                      </h3>
                      <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                        {division.summary}
                      </p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedDivision(division)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#E60000] hover:text-[#C20000] transition-colors cursor-pointer"
                      >
                        <span>Détails du service</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Proof & Security Section */}
      <section id="apropos" className="py-20 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#E60000]">Gouvernance &amp; Sécurité</p>
              <h2 className="font-display text-3xl font-bold text-[#111317] tracking-tight [text-wrap:balance]">
                Une architecture bancaire conçue pour la continuité patrimoniale
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                Depuis notre siège suisse de Zurich, chaque compte privé et mandat d’investissement bénéficie d’une infrastructure de contrôle en temps réel, de l’authentification multifacteur et d’un interlocuteur bancaire dédié.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-neutral-200">
                <div>
                  <Globe2 className="w-5 h-5 text-[#E60000] mb-2" aria-hidden="true" />
                  <h3 className="font-display font-semibold text-sm text-[#111317]">Présence directe</h3>
                  <p className="text-xs text-neutral-600 mt-1">Agences à Zurich, Genève, Bâle et Lugano.</p>
                </div>
                <div>
                  <TrendingUp className="w-5 h-5 text-[#E60000] mb-2" aria-hidden="true" />
                  <h3 className="font-display font-semibold text-sm text-[#111317]">Analyse macro</h3>
                  <p className="text-xs text-neutral-600 mt-1">Rapports de marché hebdomadaires pour nos clients.</p>
                </div>
                <div>
                  <Lock className="w-5 h-5 text-[#E60000] mb-2" aria-hidden="true" />
                  <h3 className="font-display font-semibold text-sm text-[#111317]">Conservation sûre</h3>
                  <p className="text-xs text-neutral-600 mt-1">Protocoles d’accès chiffrés et supervision FINMA.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-neutral-200 aspect-[4/3]">
                <ThemeImage
                  src={THEME_IMAGES.investmentBanking.src}
                  alt="Salle de conférence financière UBS Suisse à Zurich"
                  fallbackTitle="Zurich · Conseil Institutionnel"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Private Consultation Form */}
      <section id="contact" className="py-20 bg-[#F8F9FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-10">
            <div className="mb-8">
              <p className="text-sm font-medium text-[#E60000] mb-2">Relation Client</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111317] tracking-tight">
                Prendre contact avec un conseiller en Suisse
              </h2>
              <p className="text-sm text-neutral-600 mt-2">
                Déjà client ? Connectez-vous directement à votre espace{' '}
                <Link to="/login" className="text-[#E60000] font-medium hover:underline">
                  E-Banking
                </Link>{' '}
                pour joindre votre gestionnaire attitré.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-emerald-950">
                    Demande transmise au bureau de Zurich
                  </h3>
                  <p className="text-sm text-emerald-800 mt-1">
                    Merci, {contactName}. Un conseiller spécialisé en {contactTopic} vous répondra sous 24 heures ouvrées à l’adresse {contactEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setContactName('');
                      setContactEmail('');
                      setContactMessage('');
                    }}
                    className="mt-4 text-sm font-medium text-emerald-900 underline cursor-pointer"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-800 mb-1.5">
                      Nom complet
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ex. Marie Weber"
                      className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#E60000]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-800 mb-1.5">
                      Adresse e-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="nom@entreprise.de"
                      className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#E60000]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-neutral-800 mb-1.5">
                    Objet de la demande
                  </label>
                  <select
                    id="contact-topic"
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#E60000]"
                  >
                    <option value="Gestion de Fortune Privée">Gestion de Fortune Privée</option>
                    <option value="Banque d’Investissement">Banque d’Investissement</option>
                    <option value="Gestion d’Actifs">Gestion d’Actifs</option>
                    <option value="Assistance E-Banking">Assistance E-Banking</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-800 mb-1.5">
                    Votre message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Précisez vos objectifs ou disponibilités pour un entretien..."
                    className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#E60000] resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-sm text-[#E60000]" role="alert">
                    {formError}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#111317] text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Envoyer la demande
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Division Detail Modal */}
      {selectedDivision && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="division-modal-title"
          onClick={() => setSelectedDivision(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full overflow-hidden border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full">
              <ThemeImage
                src={selectedDivision.image.src}
                alt={selectedDivision.image.alt}
                fallbackTitle={selectedDivision.image.title}
                className="w-full h-full"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="text-xs text-neutral-500 mb-1">
                    {selectedDivision.index} · {selectedDivision.subtitle}
                  </p>
                  <h3 id="division-modal-title" className="font-display text-xl font-bold text-[#111317]">
                    {selectedDivision.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDivision(null)}
                  className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg hover:bg-neutral-100"
                  aria-label="Fermer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                {selectedDivision.summary}
              </p>
              <ul className="space-y-2 mb-6">
                {selectedDivision.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <CheckCircle2 className="w-4 h-4 text-[#E60000] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDivision(null)}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  Fermer
                </button>
                <a
                  href="#contact"
                  onClick={() => {
                    setContactTopic(selectedDivision.title);
                    setSelectedDivision(null);
                  }}
                  className="px-4 py-2 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors"
                >
                  Contacter ce pôle
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
