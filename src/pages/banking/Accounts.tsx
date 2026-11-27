import React, { useState } from 'react';
import { CreditCard, Wallet, Copy, Check, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBanking } from '../../context/BankingContext';

export function Accounts() {
  const { accounts, profile } = useBanking();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalAction, setModalAction] = useState<'account' | 'card' | null>(null);

  const handleCopyIban = (id: string, iban: string) => {
    navigator.clipboard?.writeText(iban).catch(() => undefined);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111317]">Mes Comptes</h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Vue consolidée de vos comptes EUR et CHF · Titulaire : {profile.fullName}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalAction('account')}
          className="px-4 py-2 bg-[#E60000] text-white rounded-lg hover:bg-[#C20000] transition-colors text-sm font-medium shrink-0 cursor-pointer"
        >
          Ouvrir un compte
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="bg-white p-6 rounded-xl border border-neutral-200 flex flex-col justify-between gap-6"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-neutral-100 text-[#111317] shrink-0">
                  {acc.type === 'checking' ? (
                    <Wallet className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <CreditCard className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-[#111317]">{acc.name}</h3>
                    <span className="text-xs text-neutral-400" aria-hidden="true">·</span>
                    <span
                      className={
                        acc.status === 'active'
                          ? 'text-xs font-semibold text-emerald-700'
                          : acc.status === 'blocked'
                            ? 'text-xs font-semibold text-[#E60000]'
                            : 'text-xs text-neutral-500'
                      }
                    >
                      {acc.status === 'active'
                        ? 'Actif'
                        : acc.status === 'blocked'
                          ? 'Bloqué'
                          : 'Inactif'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-neutral-500 font-mono tabular-nums">{acc.iban}</p>
                    <button
                      type="button"
                      onClick={() => handleCopyIban(acc.id, acc.iban)}
                      className="text-neutral-400 hover:text-[#111317] transition-colors cursor-pointer"
                      aria-label={`Copier l'IBAN ${acc.iban}`}
                    >
                      {copiedId === acc.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-end pt-4 border-t border-neutral-100">
              <div>
                <p className="text-xs text-neutral-500 mb-1">
                  {acc.status === 'blocked' ? 'Montant bloqué' : 'Solde disponible'}
                </p>
                <p className="font-mono text-2xl font-bold text-[#111317] tabular-nums">
                  {acc.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}{' '}
                  <span className="text-sm font-medium text-neutral-500">{acc.currency}</span>
                </p>
              </div>
              <div className="flex items-center gap-4">
                {acc.balance > 0 && (
                  <Link
                    to="/dashboard/transfers"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E60000] hover:underline"
                  >
                    <span>Virement</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  to="/dashboard/transactions"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-[#E60000] transition-colors"
                >
                  <span>Opérations</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Associated Cards */}
      <div className="bg-white rounded-xl border border-neutral-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-bold text-[#111317]">Cartes associées</h3>
          <span className="text-xs text-neutral-500">2 cartes rattachées</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#111317] rounded-xl p-5 text-white flex flex-col justify-between aspect-[16/10] border border-neutral-800">
            <div className="flex justify-between items-start">
              <span className="font-mono tracking-widest text-sm font-semibold">UBS</span>
              <span className="text-xs text-neutral-400 font-mono">DEBIT · BLOQUÉE</span>
            </div>
            <div>
              <p className="font-mono text-base tracking-widest mb-2 tabular-nums">•••• •••• •••• 4589</p>
              <div className="flex justify-between items-end text-xs text-neutral-400">
                <span className="uppercase">{profile.fullName}</span>
                <span className="font-mono tabular-nums">12/28</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-700 to-amber-900 rounded-xl p-5 text-white flex flex-col justify-between aspect-[16/10]">
            <div className="flex justify-between items-start">
              <span className="font-mono tracking-widest text-sm font-semibold">UBS</span>
              <span className="text-xs text-amber-200 font-mono">GOLD</span>
            </div>
            <div>
              <p className="font-mono text-base tracking-widest mb-2 tabular-nums">•••• •••• •••• 9876</p>
              <div className="flex justify-between items-end text-xs text-amber-200">
                <span className="uppercase">{profile.fullName}</span>
                <span className="font-mono tabular-nums">09/27</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setModalAction('card')}
            className="border border-dashed border-neutral-300 rounded-xl flex flex-col items-center justify-center text-neutral-600 hover:border-[#E60000] hover:text-[#E60000] hover:bg-neutral-50 transition-colors aspect-[16/10] cursor-pointer"
          >
            <span className="text-xl mb-1">+</span>
            <span className="text-sm font-medium">Commander une carte</span>
          </button>
        </div>
      </div>

      {modalAction && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalAction(null)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-lg text-[#111317]">
                {modalAction === 'account' ? 'Ouverture de sous-compte' : 'Commande de carte bancaire'}
              </h3>
              <button
                type="button"
                onClick={() => setModalAction(null)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed mb-6">
              Votre espace fait actuellement l’objet d’une restriction temporaire. Pour {modalAction === 'account' ? 'ouvrir un nouveau compte' : 'commander une carte supplémentaire'}, veuillez adresser votre demande directement à votre conseiller {profile.advisorName}.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalAction(null)}
                className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg"
              >
                Fermer
              </button>
              <Link
                to="/dashboard/messages"
                className="px-4 py-2 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors"
              >
                Écrire au conseiller
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
