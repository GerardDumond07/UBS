import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  CreditCard,
  Lock,
  Wallet,
  Calendar,
  FileText,
  Clock,
  Download,
  Mail,
  ShieldAlert,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBanking } from '../../context/BankingContext';
import { THEME_IMAGES } from '../../data/assets';
import { ThemeImage } from '../../components/ThemeImage';

export function Dashboard() {
  const { profile, accounts, blockedAmount, unlockRequirementLabel, transfers } =
    useBanking();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [downloadNotice, setDownloadNotice] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const primaryAccount = accounts[0];
  const recentTotal = transfers
    .filter((t) => t.currency === 'EUR')
    .reduce((sum, t) => sum + t.amount, 0);

  const formatDate = (date: Date) =>
    date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  const formatTime = (date: Date) =>
    date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const handleDownloadStatement = () => {
    const content = [
      'UBS SUISSE — SYNTHÈSE PATRIMONIALE',
      `Date d'édition : ${formatDate(currentTime)} à ${formatTime(currentTime)}`,
      `Titulaire : ${profile.fullName}`,
      `Pays : ${profile.country}`,
      `Banque : ${profile.bankName}`,
      `Montant bloqué : ${blockedAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} EUR`,
      `Montant à pour débloquer : ${unlockRequirementLabel}`,
      '',
      ...accounts.map(
        (acc) =>
          `${acc.name} (${acc.iban}) : ${acc.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${acc.currency}`
      ),
      '',
      'Transactions récentes :',
      ...transfers.map(
        (t) =>
          `- ${t.beneficiaryName} : -${t.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${t.currency} (${t.reference})`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'UBS_Synthese_Marie_Louperet_2026.txt';
    a.click();
    URL.revokeObjectURL(url);
    setDownloadNotice('Synthèse téléchargée.');
    setTimeout(() => setDownloadNotice(''), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <p className="text-xs font-medium text-neutral-500 mb-1">
            {profile.bankName} · {profile.country}
          </p>
          <h2 className="font-display text-2xl font-bold text-[#111317]">
            Bonjour, {profile.firstName} {profile.lastName}
          </h2>
          <div className="flex items-center gap-2 text-neutral-500 mt-1 text-xs sm:text-sm font-mono tabular-nums">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Connectée le {formatDate(currentTime)} à {formatTime(currentTime)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {downloadNotice && (
            <span className="text-xs font-medium text-emerald-700">{downloadNotice}</span>
          )}
          <button
            type="button"
            onClick={handleDownloadStatement}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-[#111317] rounded-lg hover:bg-neutral-50 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Télécharger rapport</span>
          </button>
          <Link
            to="/dashboard/transfers"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#E60000] text-white rounded-lg hover:bg-[#C20000] transition-colors text-sm font-medium whitespace-nowrap"
          >
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span>Nouveau virement</span>
          </Link>
        </div>
      </div>

      {/* Blocked Amount & Unlock Requirement Banner */}
      <div
        role="status"
        className="bg-red-50 border border-red-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-red-950"
      >
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 bg-red-100 rounded-lg text-[#E60000] shrink-0">
            <ShieldAlert className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#111317]">
              <span>Montant bloqué :</span>
              <span className="font-mono text-[#E60000] tabular-nums">
                {blockedAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
              </span>
            </div>
            <p className="text-xs font-semibold text-red-900 mt-1">
              Montant à pour débloquer
            </p>
          </div>
        </div>
        <Link
          to="/dashboard/messages"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#E60000] text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors whitespace-nowrap shrink-0"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Contacter le conseiller</span>
        </Link>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-neutral-200">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-medium mb-3">
            <span>Solde Total ({profile.bankName})</span>
            <Wallet className="w-4 h-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="font-mono text-2xl font-bold text-[#111317] tabular-nums">
            {primaryAccount.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
          </p>
          <p className="text-xs text-neutral-500 mt-1.5">Compte Privé · {profile.country}</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-medium mb-3">
            <span>Montant bloqué</span>
            <Lock className="w-4 h-4 text-[#E60000]" aria-hidden="true" />
          </div>
          <p className="font-mono text-2xl font-bold text-[#E60000] tabular-nums">
            {blockedAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-medium mb-3">
            <span>Montant à pour débloquer</span>
            <ShieldAlert className="w-4 h-4 text-neutral-400" aria-hidden="true" />
          </div>
          <Link
            to="/dashboard/messages"
            className="text-xs font-medium text-[#E60000] hover:underline inline-block"
          >
            {profile.advisorName}
          </Link>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200">
          <div className="flex items-center justify-between text-neutral-500 text-xs font-medium mb-3">
            <span>Transactions récentes</span>
            <CreditCard className="w-4 h-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="font-mono text-2xl font-bold text-[#111317] tabular-nums">
            {recentTotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Recent Transactions */}
          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-200 flex justify-between items-center">
              <h3 className="font-display font-bold text-[#111317]">Les transactions récentes</h3>
              <Link
                to="/dashboard/transactions"
                className="text-xs font-medium text-[#E60000] hover:underline"
              >
                Historique complet
              </Link>
            </div>
            <div className="divide-y divide-neutral-100">
              {transfers.slice(0, 6).map((trf) => (
                <div
                  key={trf.id}
                  className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111317] truncate">
                      {trf.beneficiaryName}
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5 truncate">
                      {new Date(trf.executedAt).toLocaleDateString('fr-FR')} · {trf.motif}
                    </p>
                  </div>
                  <span className="font-mono font-semibold text-sm text-[#111317] tabular-nums shrink-0">
                    -{trf.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}{' '}
                    {trf.currency}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Private Advisory Banner */}
          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto">
              <ThemeImage
                src={THEME_IMAGES.wealthAdvisory.src}
                alt={THEME_IMAGES.wealthAdvisory.alt}
                fallbackTitle={THEME_IMAGES.wealthAdvisory.title}
                className="w-full h-full"
              />
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs text-neutral-500 mb-1">
                  {profile.bankName} · Zurich, {profile.country}
                </p>
                <h3 className="font-display text-lg font-bold text-[#111317]">
                  {profile.advisorName}
                </h3>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <Link
                  to="/dashboard/messages"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#111317] text-white text-xs font-medium rounded-lg hover:bg-neutral-800 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ouvrir la messagerie</span>
                </Link>
                <Link
                  to="/dashboard/accounts"
                  className="text-xs font-medium text-neutral-600 hover:text-[#111317]"
                >
                  Voir mes comptes
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#111317] rounded-xl p-6 text-white relative overflow-hidden border border-neutral-800">
            <div className="flex justify-between items-start mb-8">
              <span className="font-mono text-base tracking-widest font-semibold">
                {profile.bankName}
              </span>
              <span className="text-xs font-semibold text-[#E60000]">Bloqué</span>
            </div>
            <div className="mb-6">
              <p className="text-xs text-neutral-400 mb-1">Montant bloqué</p>
              <p className="font-mono text-2xl font-bold tracking-tight tabular-nums">
                {primaryAccount.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
              </p>
            </div>
            <div className="flex justify-between items-end pt-4 border-t border-white/10">
              <div>
                <p className="text-[11px] text-neutral-400 mb-0.5">Titulaire · Suisse 🇨🇭</p>
                <p className="font-medium text-sm tracking-wide uppercase">{profile.fullName}</p>
              </div>
              <p className="font-mono text-sm tracking-widest tabular-nums">•••• 4589</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <h3 className="font-display font-bold text-sm text-[#111317] mb-3">Accès rapides</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/dashboard/transfers"
                className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-colors flex flex-col items-start gap-1.5 text-xs font-medium text-[#111317]"
              >
                <ArrowUpRight className="w-4 h-4 text-[#E60000]" aria-hidden="true" />
                <span>Virements</span>
              </Link>
              <Link
                to="/dashboard/accounts"
                className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-colors flex flex-col items-start gap-1.5 text-xs font-medium text-[#111317]"
              >
                <Wallet className="w-4 h-4 text-[#E60000]" aria-hidden="true" />
                <span>Mes Comptes</span>
              </Link>
              <Link
                to="/dashboard/documents"
                className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-colors flex flex-col items-start gap-1.5 text-xs font-medium text-[#111317]"
              >
                <FileText className="w-4 h-4 text-[#E60000]" aria-hidden="true" />
                <span>Documents</span>
              </Link>
              <Link
                to="/dashboard/messages"
                className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-colors flex flex-col items-start gap-1.5 text-xs font-medium text-[#111317]"
              >
                <Mail className="w-4 h-4 text-[#E60000]" aria-hidden="true" />
                <span>Messagerie</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
