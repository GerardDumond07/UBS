import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft, Delete, CheckCircle2, ShieldCheck, AlertCircle, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { THEME_IMAGES } from '../data/assets';
import { ThemeImage } from '../components/ThemeImage';
import { UbsLogo } from '../components/UbsLogo';

const KeypadButton: React.FC<{ digit: string; onClick: (digit: string) => void }> = ({ digit, onClick }) => (
  <motion.button
    whileTap={{ scale: 0.96 }}
    type="button"
    onClick={() => onClick(digit)}
    className="w-full h-11 bg-white border border-neutral-200 rounded-lg text-base font-mono font-semibold text-[#111317] hover:bg-neutral-50 hover:border-[#E60000] hover:text-[#E60000] transition-colors duration-150 flex items-center justify-center cursor-pointer tabular-nums"
  >
    {digit}
  </motion.button>
);

export function Login() {
  const navigate = useNavigate();
  const [clientId, setClientId] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [activeField, setActiveField] = useState<'clientId' | 'accessCode'>('clientId');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [helpModal, setHelpModal] = useState<'forgot' | 'security' | null>(null);

  const handleKeyPress = (digit: string) => {
    if (activeField === 'clientId') {
      if (clientId.length < 12) setClientId((prev) => prev + digit);
    } else {
      if (accessCode.length < 8) setAccessCode((prev) => prev + digit);
    }
    setError('');
  };

  const handleClear = () => {
    if (activeField === 'clientId') {
      setClientId((prev) => prev.slice(0, -1));
    } else {
      setAccessCode((prev) => prev.slice(0, -1));
    }
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (clientId !== '00245811' || accessCode !== '75419891') {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setError('Identifiant client ou code d’accès incorrect. Veuillez vérifier vos données.');
        setAccessCode('');
      }, 800);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Architectural Showcase (Desktop) */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#111317] text-white flex-col justify-between p-12 overflow-hidden">
        <ThemeImage
          src={THEME_IMAGES.heroFrankfurt.src}
          alt={THEME_IMAGES.heroFrankfurt.alt}
          fallbackTitle={THEME_IMAGES.heroFrankfurt.title}
          className="absolute inset-0 w-full h-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111317]/95 via-[#111317]/65 to-[#111317]/50"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="focus-visible:outline-2 focus-visible:outline-white">
            <UbsLogo inverted />
          </Link>
          <span className="text-xs text-neutral-300 font-medium">
            Zurich · Suisse 🇨🇭 · E-Banking
          </span>
        </div>

        <div className="relative z-10 max-w-md space-y-5">
          <h1 className="font-display text-3xl font-bold leading-tight [text-wrap:balance]">
            Accès sécurisé à votre espace patrimonial UBS Suisse
          </h1>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Utilisez votre numéro de contrat et le clavier numérique sécurisé pour consulter vos comptes, relevés et correspondances confidentielles.
          </p>
          <div className="pt-4 border-t border-white/15 flex items-center gap-3 text-xs text-neutral-300">
            <ShieldCheck className="w-4 h-4 text-[#E60000] shrink-0" aria-hidden="true" />
            <span>Session protégée par chiffrement TLS 1.3 et contrôle matériel.</span>
          </div>
        </div>
      </div>

      {/* Right Authentication Column */}
      <div className="lg:col-span-6 flex flex-col items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#111317] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Retour à l’accueil</span>
            </Link>
            <div className="lg:hidden">
              <UbsLogo />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden"
          >
            <div className="bg-[#111317] text-white px-6 py-5 border-b border-neutral-800">
              <p className="text-xs text-neutral-400 mb-1">Portail Client · Suisse 🇨🇭</p>
              <h2 className="font-display text-xl font-bold tracking-tight">UBS SUISSE</h2>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Client ID Field */}
                <div>
                  <label
                    htmlFor="client-id-input"
                    onClick={() => setActiveField('clientId')}
                    className={clsx(
                      'block text-xs font-semibold mb-1.5 cursor-pointer transition-colors',
                      activeField === 'clientId' ? 'text-[#E60000]' : 'text-neutral-600'
                    )}
                  >
                    Identifiant client (N° de contrat)
                  </label>
                  <div className="relative">
                    <input
                      id="client-id-input"
                      type="text"
                      value={clientId}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 12);
                        setClientId(val);
                        setError('');
                      }}
                      onFocus={() => setActiveField('clientId')}
                      className={clsx(
                        'w-full border rounded-lg px-3.5 py-2.5 text-base font-mono tracking-widest tabular-nums focus:outline-none transition-colors',
                        activeField === 'clientId'
                          ? 'bg-white border-[#E60000] text-[#111317] ring-2 ring-[#E60000]/15'
                          : 'bg-neutral-50 border-neutral-300 text-neutral-700'
                      )}
                      placeholder="••••••••"
                      inputMode="numeric"
                      autoComplete="username"
                    />
                    {clientId && activeField === 'clientId' && (
                      <button
                        type="button"
                        onClick={() => setClientId('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#E60000] p-1"
                        aria-label="Effacer l'identifiant"
                      >
                        <Delete className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Access Code Field */}
                <div>
                  <label
                    htmlFor="access-code-input"
                    onClick={() => setActiveField('accessCode')}
                    className={clsx(
                      'block text-xs font-semibold mb-1.5 cursor-pointer transition-colors',
                      activeField === 'accessCode' ? 'text-[#E60000]' : 'text-neutral-600'
                    )}
                  >
                    Code d’accès personnel
                  </label>
                  <div className="relative">
                    <input
                      id="access-code-input"
                      type="password"
                      value={accessCode}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 8);
                        setAccessCode(val);
                        setError('');
                      }}
                      onFocus={() => setActiveField('accessCode')}
                      className={clsx(
                        'w-full border rounded-lg px-3.5 py-2.5 text-base font-mono tracking-widest tabular-nums focus:outline-none transition-colors',
                        activeField === 'accessCode'
                          ? 'bg-white border-[#E60000] text-[#111317] ring-2 ring-[#E60000]/15'
                          : 'bg-neutral-50 border-neutral-300 text-neutral-700'
                      )}
                      placeholder="••••••••"
                      inputMode="numeric"
                      autoComplete="current-password"
                    />
                    {accessCode && activeField === 'accessCode' && (
                      <button
                        type="button"
                        onClick={() => setAccessCode('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#E60000] p-1"
                        aria-label="Effacer le code d’accès"
                      >
                        <Delete className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-[#E60000] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Virtual Numeric Keypad */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                    <span>Clavier virtuel sécurisé</span>
                    <span>
                      Champ actif :{' '}
                      <strong className="text-neutral-800">
                        {activeField === 'clientId' ? 'Identifiant' : 'Code d’accès'}
                      </strong>
                    </span>
                  </div>
                  <div className="max-w-[280px] mx-auto grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                      <KeypadButton key={num} digit={num.toString()} onClick={handleKeyPress} />
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveField((prev) => (prev === 'clientId' ? 'accessCode' : 'clientId'))
                      }
                      className="w-full h-11 bg-neutral-100 border border-neutral-200 rounded-lg text-xs font-medium text-neutral-700 hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      Suivant
                    </button>
                    <KeypadButton digit="0" onClick={handleKeyPress} />
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={handleClear}
                      className="w-full h-11 bg-neutral-100 border border-neutral-200 rounded-lg text-neutral-700 hover:bg-neutral-200 hover:text-[#E60000] transition-colors flex items-center justify-center cursor-pointer"
                      aria-label="Effacer un chiffre"
                    >
                      <Delete className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#E60000] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#C20000] transition-colors duration-150 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Se connecter</span>
                      <Lock className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="bg-neutral-50 px-6 py-3.5 border-t border-neutral-200 flex items-center justify-center gap-2 text-xs text-neutral-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span>Connexion chiffrée · UBS Suisse</span>
            </div>
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-neutral-600">
            <button
              type="button"
              onClick={() => setHelpModal('forgot')}
              className="hover:text-[#E60000] transition-colors cursor-pointer"
            >
              Identifiants oubliés ?
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setHelpModal('security')}
              className="hover:text-[#E60000] transition-colors cursor-pointer"
            >
              Informations de sécurité
            </button>
          </div>
        </div>
      </div>

      {helpModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setHelpModal(null)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#111317]">
                {helpModal === 'forgot' ? 'Récupération d’accès E-Banking' : 'Sécurité E-Banking UBS'}
              </h3>
              <button
                type="button"
                onClick={() => setHelpModal(null)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg hover:bg-neutral-100"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed mb-6">
              {helpModal === 'forgot'
                ? 'Pour réinitialiser votre code d’accès personnel ou obtenir un nouveau contrat E-Banking, veuillez contacter le service client UBS Suisse au +41 44 234 11 11 muni de votre numéro de contrat.'
                : 'Vérifiez toujours que la connexion est établie sur le domaine officiel avant de saisir vos identifiants. Le clavier numérique protège votre saisie contre l’enregistrement de frappe.'}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setHelpModal(null)}
                className="px-4 py-2 bg-[#111317] text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Compris
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
