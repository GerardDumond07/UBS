import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Edit2, Shield, Key, CheckCircle2, X, Building2, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBanking } from '../../context/BankingContext';

export function Profile() {
  const { profile, updateProfile, blockedAmount, settings } = useBanking();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState(profile.email);
  const [phoneInput, setPhoneInput] = useState(profile.phone);
  const [addressInput, setAddressInput] = useState(profile.address);
  const [savedNotice, setSavedNotice] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      email: emailInput.trim() || profile.email,
      phone: phoneInput.trim() || profile.phone,
      address: addressInput.trim() || profile.address,
    });
    setEditModalOpen(false);
    setSavedNotice('Coordonnées mises à jour.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111317]">Mon Profil</h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Données d’identité et coordonnées enregistrées auprès d’{profile.bankName} ({profile.country})
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{savedNotice}</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="md:col-span-4 space-y-5">
          <div className="bg-white rounded-xl border border-neutral-200 p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-neutral-100 border border-neutral-200 mx-auto mb-4 flex items-center justify-center font-display text-xl font-bold text-neutral-700">
              ML
            </div>
            <h3 className="font-display text-lg font-bold text-[#111317]">{profile.fullName}</h3>
            <p className="text-xs text-neutral-500 mt-1">
              {profile.bankName} · {profile.country}
            </p>
            <div className="mt-4 pt-4 border-t border-neutral-100 space-y-1 text-xs">
              <div className="flex items-center justify-center gap-1.5 font-semibold text-[#E60000]">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Statut : Compte Bloqué</span>
              </div>
              <p className="font-mono font-bold text-[#111317] tabular-nums">
                {blockedAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
              </p>
            </div>
          </div>

          <div className="bg-[#111317] rounded-xl p-6 text-white border border-neutral-800">
            <h3 className="font-display font-bold text-base mb-1.5">Conseiller dédié</h3>
            <p className="text-xs text-neutral-400 mb-4">{profile.advisorName}</p>
            <Link
              to="/dashboard/messages"
              className="block w-full py-2.5 bg-[#E60000] text-white text-center rounded-lg text-xs font-semibold hover:bg-[#C20000] transition-colors"
            >
              Contacter mon conseiller
            </Link>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-8 space-y-5">
          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-bold text-base text-[#111317]">Informations Personnelles</h3>
              <span className="text-xs text-neutral-400">Vérifiées KYC</span>
            </div>
            <div className="divide-y divide-neutral-100">
              <div className="flex items-center gap-3.5 py-3">
                <User className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Prénom</p>
                  <p className="text-sm font-medium text-[#111317]">{profile.firstName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-3">
                <User className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Nom</p>
                  <p className="text-sm font-medium text-[#111317]">{profile.lastName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-3">
                <Globe className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Pays</p>
                  <p className="text-sm font-medium text-[#111317]">{profile.country}</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-3">
                <Building2 className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Nom de banque</p>
                  <p className="text-sm font-medium text-[#111317]">{profile.bankName}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-bold text-base text-[#111317]">Coordonnées</h3>
              <button
                type="button"
                onClick={() => {
                  setEmailInput(profile.email);
                  setPhoneInput(profile.phone);
                  setAddressInput(profile.address);
                  setEditModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E60000] hover:text-[#C20000] cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Modifier</span>
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              <div className="flex items-center gap-3.5 py-3">
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Adresse e-mail</p>
                  <p className="text-sm font-medium text-[#111317]">{profile.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-3">
                <Phone className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Téléphone</p>
                  <p className="text-sm font-medium font-mono tabular-nums text-[#111317]">{profile.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-3">
                <MapPin className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500">Adresse postale</p>
                  <p className="text-sm font-medium text-[#111317]">{profile.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-bold text-base text-[#111317]">Sécurité du compte</h3>
              <Link
                to="/dashboard/settings"
                className="text-xs font-semibold text-[#E60000] hover:underline"
              >
                Gérer dans Paramètres
              </Link>
            </div>
            <div className="divide-y divide-neutral-100">
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3.5">
                  <Key className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-[#111317]">Code d’accès personnel</p>
                    <p className="text-xs text-neutral-500">Dernière modification il y a 3 mois</p>
                  </div>
                </div>
                <Link to="/dashboard/settings" className="text-xs font-medium text-neutral-700 hover:text-[#111317]">
                  Modifier
                </Link>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3.5">
                  <Shield className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-[#111317]">Authentification à deux facteurs</p>
                    <p className="text-xs text-emerald-700 font-medium">
                      {settings.twoFactorEnabled ? 'Activée (UBS Access)' : 'Désactivée'}
                    </p>
                  </div>
                </div>
                <Link to="/dashboard/settings" className="text-xs font-medium text-neutral-700 hover:text-[#111317]">
                  Configurer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#111317]">Modifier mes coordonnées</h3>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label htmlFor="edit-email" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Adresse e-mail
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#E60000]"
                />
              </div>
              <div>
                <label htmlFor="edit-phone" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Téléphone
                </label>
                <input
                  id="edit-phone"
                  type="text"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-[#E60000]"
                />
              </div>
              <div>
                <label htmlFor="edit-address" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Adresse postale
                </label>
                <input
                  id="edit-address"
                  type="text"
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#E60000]"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
