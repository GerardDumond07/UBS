import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShieldCheck } from 'lucide-react';
import { UbsLogo } from './UbsLogo';

type LegalTopic = 'terms' | 'privacy' | 'fraud' | null;

const LEGAL_COPY: Record<Exclude<LegalTopic, null>, { title: string; paragraphs: string[] }> = {
  terms: {
    title: "Conditions générales d'utilisation",
    paragraphs: [
      "L'accès aux services en ligne d'UBS Suisse est réservé aux titulaires disposant d'un contrat E-Banking actif.",
      "Les informations présentées sur ce portail ont une portée informative et ne constituent ni une offre contractuelle ni une sollicitation d'investissement.",
    ],
  },
  privacy: {
    title: 'Déclaration de confidentialité',
    paragraphs: [
      'UBS Suisse traite vos données personnelles conformément à la Loi fédérale sur la protection des données (LPD) et au secret bancaire suisse.',
      'Toutes les sessions E-Banking sont protégées par chiffrement de bout en bout et authentification forte.',
    ],
  },
  fraud: {
    title: 'Signaler un courriel ou appel suspect',
    paragraphs: [
      'UBS ne vous demandera jamais votre code d’accès complet ni vos identifiants par courriel, SMS ou téléphone.',
      'En cas de doute, contactez immédiatement votre conseiller dédié à Zurich ou écrivez via votre messagerie sécurisée E-Banking.',
    ],
  },
};

export function Footer() {
  const [activeModal, setActiveModal] = useState<LegalTopic>(null);

  return (
    <footer className="bg-[#111317] text-neutral-300 border-t border-neutral-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-800">
          <div className="space-y-4">
            <UbsLogo inverted />
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              UBS Switzerland AG · Bahnhofstrasse 45, 8001 Zürich, Suisse 🇨🇭.
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-4">Divisions</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="/#divisions" className="hover:text-white transition-colors">
                  Gestion de Fortune
                </a>
              </li>
              <li>
                <a href="/#divisions" className="hover:text-white transition-colors">
                  Banque d’Investissement
                </a>
              </li>
              <li>
                <a href="/#divisions" className="hover:text-white transition-colors">
                  Gestion d’Actifs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-4">Institution</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="/#apropos" className="hover:text-white transition-colors">
                  Notre présence européenne
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-white transition-colors">
                  Prendre rendez-vous
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Accès E-Banking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-4">Sécurité & Conformité</h3>
            <div className="flex items-start gap-2.5 text-sm text-neutral-400 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#E60000] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Supervisée par l’Autorité fédérale de surveillance des marchés financiers (FINMA).</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-neutral-400">
          <div className="flex flex-wrap gap-6">
            <button
              type="button"
              onClick={() => setActiveModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Conditions d’utilisation
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Confidentialité
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('fraud')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Signaler une fraude
            </button>
          </div>
          <p className="tabular-nums">
            &copy; UBS 1998 – {new Date().getFullYear()}. Tous droits réservés.
          </p>
        </div>
      </div>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white text-[#111317] rounded-xl max-w-md w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h4 id="legal-modal-title" className="font-display font-bold text-lg">
                {LEGAL_COPY[activeModal].title}
              </h4>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 transition-colors"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-neutral-600 leading-relaxed">
              {LEGAL_COPY[activeModal].paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-[#111317] text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
