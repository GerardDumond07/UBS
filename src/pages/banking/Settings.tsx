import React, { useState } from 'react';
import { Shield, Bell, Globe, Smartphone, Lock, X, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import { useBanking } from '../../context/BankingContext';

export function Settings() {
  const { settings, updateSettings, devices, revokeDevice } = useBanking();
  const [passwordModal, setPasswordModal] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwFeedback, setPwFeedback] = useState('');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPw.length < 4 || newPw.length < 6) {
      setPwFeedback('Veuillez saisir votre code actuel et un nouveau code d’au moins 6 chiffres.');
      return;
    }
    setPasswordModal(false);
    setCurrentPw('');
    setNewPw('');
    setPwFeedback('Code d’accès mis à jour.');
    setTimeout(() => setPwFeedback(''), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111317]">Paramètres</h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Sécurité de l’accès E-Banking, appareils connectés et préférences
          </p>
        </div>
        {pwFeedback && !passwordModal && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{pwFeedback}</span>
          </span>
        )}
      </div>

      {/* Security & Login */}
      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-neutral-50 border-b border-neutral-200 font-display font-semibold text-sm text-[#111317]">
          Sécurité &amp; Connexion
        </div>
        <div className="divide-y divide-neutral-100">
          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3.5">
              <Shield className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-[#111317]">Authentification à deux facteurs</h3>
                <p className="text-xs text-neutral-500">Validation biométrique via UBS Access App</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.twoFactorEnabled}
              onClick={() => updateSettings({ twoFactorEnabled: !settings.twoFactorEnabled })}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
                settings.twoFactorEnabled
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
              )}
            >
              {settings.twoFactorEnabled ? 'Activée' : 'Désactivée'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3.5">
              <Lock className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-[#111317]">Changer de code d’accès</h3>
                <p className="text-xs text-neutral-500">Dernière modification il y a 3 mois</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPwFeedback('');
                setPasswordModal(true);
              }}
              className="px-3.5 py-1.5 text-xs font-medium text-[#111317] border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              Modifier
            </button>
          </div>
        </div>
      </div>

      {/* Connected Devices */}
      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <span className="font-display font-semibold text-sm text-[#111317]">Appareils connectés</span>
          <span className="text-xs font-mono text-neutral-500 tabular-nums">{devices.length} session(s)</span>
        </div>
        <div className="divide-y divide-neutral-100">
          {devices.map((dev) => (
            <div key={dev.id} className="flex items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3.5">
                <Smartphone className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#111317]">{dev.name}</p>
                  <p className="text-xs text-neutral-500">
                    {dev.location} · <span className="font-mono tabular-nums">{dev.lastActive}</span>
                  </p>
                </div>
              </div>
              {dev.current ? (
                <span className="text-xs font-medium text-emerald-700">Session active</span>
              ) : (
                <button
                  type="button"
                  onClick={() => revokeDevice(dev.id)}
                  className="text-xs font-medium text-[#E60000] hover:underline cursor-pointer"
                >
                  Révoquer
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Preferences & Privacy */}
      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-neutral-50 border-b border-neutral-200 font-display font-semibold text-sm text-[#111317]">
          Préférences &amp; Confidentialité
        </div>
        <div className="divide-y divide-neutral-100">
          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3.5">
              <Bell className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-[#111317]">Alertes de sécurité par e-mail</h3>
                <p className="text-xs text-neutral-500">Notifications lors d’une connexion ou modification</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.securityAlerts}
              onClick={() => updateSettings({ securityAlerts: !settings.securityAlerts })}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
                settings.securityAlerts
                  ? 'bg-[#111317] text-white'
                  : 'bg-neutral-100 text-neutral-600'
              )}
            >
              {settings.securityAlerts ? 'Activées' : 'Désactivées'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3.5">
              <Globe className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-[#111317]">Langue de l’interface</h3>
                <p className="text-xs text-neutral-500">Affichage du portail client</p>
              </div>
            </div>
            <select
              value={settings.language}
              onChange={(e) =>
                updateSettings({ language: e.target.value as 'Français' | 'Deutsch' | 'English' })
              }
              className="border border-neutral-200 rounded-lg px-3 py-1.5 text-xs font-medium bg-white text-[#111317] focus:outline-none focus:border-[#E60000]"
            >
              <option value="Français">Français</option>
              <option value="Deutsch">Deutsch</option>
              <option value="English">English</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3.5">
              <Shield className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-[#111317]">Communications patrimoniales</h3>
                <p className="text-xs text-neutral-500">Recevoir les analyses trimestrielles d’UBS Research</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.marketingConsent}
              onClick={() => updateSettings({ marketingConsent: !settings.marketingConsent })}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
                settings.marketingConsent
                  ? 'bg-[#111317] text-white'
                  : 'bg-neutral-100 text-neutral-600'
              )}
            >
              {settings.marketingConsent ? 'Acceptées' : 'Refusées'}
            </button>
          </div>
        </div>
      </div>

      {passwordModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPasswordModal(false)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#111317]">Modifier le code d’accès</h3>
              <button
                type="button"
                onClick={() => setPasswordModal(false)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label htmlFor="pw-current" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Code actuel
                </label>
                <input
                  id="pw-current"
                  type="password"
                  inputMode="numeric"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-[#E60000]"
                />
              </div>
              <div>
                <label htmlFor="pw-new" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Nouveau code (6 à 8 chiffres)
                </label>
                <input
                  id="pw-new"
                  type="password"
                  inputMode="numeric"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-[#E60000]"
                />
              </div>
              {pwFeedback && <p className="text-xs text-[#E60000]">{pwFeedback}</p>}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPasswordModal(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
                >
                  Valider
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
