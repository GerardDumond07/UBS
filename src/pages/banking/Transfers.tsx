import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Mail,
  Send,
  RefreshCw,
  Download,
  User,
  Search,
  Check,
} from 'lucide-react';
import { useBanking, TransferRecord } from '../../context/BankingContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Transfers() {
  const { accounts, profile, executeTransfer, updateTransferReceiptStatus, addNotification } =
    useBanking();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0]?.id ?? 'acc-private');
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [beneficiaryIban, setBeneficiaryIban] = useState('');
  const [beneficiaryEmail, setBeneficiaryEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [motif, setMotif] = useState('');
  const [formError, setFormError] = useState('');

  const [isSending, setIsSending] = useState(false);
  const [completedTransfer, setCompletedTransfer] = useState<TransferRecord | null>(null);

  const selectedAccount = accounts.find((a) => a.id === selectedAccountId) ?? accounts[0];

  const dispatchSmtpReceipt = async (transfer: TransferRecord) => {
    setIsSending(true);
    try {
      const res = await fetch('/api/send-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientName: transfer.beneficiaryName,
          recipientEmail: transfer.beneficiaryEmail,
          recipientIban: transfer.beneficiaryIban,
          amount: transfer.amount,
          currency: transfer.currency,
          reference: transfer.motif,
          senderName: profile.fullName,
          senderIban: transfer.senderIban,
          transferRef: transfer.reference,
          executedAt: transfer.executedAt,
        }),
      });

      const rawText = await res.text();
      let data: { ok?: boolean; messageId?: string; error?: string } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as { ok?: boolean; messageId?: string; error?: string };
        } catch {
          data = {};
        }
      }

      if (res.ok && data.ok) {
        updateTransferReceiptStatus(transfer.id, {
          receiptStatus: 'sent',
          receiptMessageId: data.messageId,
          receiptError: undefined,
        });
        setCompletedTransfer((prev) =>
          prev
            ? {
                ...prev,
                receiptStatus: 'sent',
                receiptMessageId: data.messageId,
                receiptError: undefined,
              }
            : prev
        );
        addNotification({
          title: 'Accusé de réception envoyé',
          detail: `Reçu ${transfer.reference} transmis par e-mail à ${transfer.beneficiaryEmail}.`,
          time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          severity: 'info',
        });
      } else {
        const errMsg =
          data.error ||
          `Erreur serveur HTTP ${res.status} lors de l'envoi de l'e-mail (/api/send-receipt).`;
        updateTransferReceiptStatus(transfer.id, {
          receiptStatus: 'failed',
          receiptError: errMsg,
        });
        setCompletedTransfer((prev) =>
          prev ? { ...prev, receiptStatus: 'failed', receiptError: errMsg } : prev
        );
      }
    } catch {
      const errMsg = 'Impossible de joindre le service d’envoi (/api/send-receipt).';
      updateTransferReceiptStatus(transfer.id, {
        receiptStatus: 'failed',
        receiptError: errMsg,
      });
      setCompletedTransfer((prev) =>
        prev ? { ...prev, receiptStatus: 'failed', receiptError: errMsg } : prev
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleNextStep1 = () => {
    const cleanIban = beneficiaryIban.replace(/\s+/g, '');
    if (!beneficiaryName.trim()) {
      setFormError('Veuillez renseigner le nom du bénéficiaire.');
      return;
    }
    if (cleanIban.length < 4 || !/^[A-Z0-9]+$/i.test(cleanIban)) {
      setFormError('Veuillez saisir un IBAN ou numéro de compte valide.');
      return;
    }
    if (beneficiaryEmail.trim() && !EMAIL_REGEX.test(beneficiaryEmail.trim())) {
      setFormError("Veuillez saisir une adresse e-mail valide.");
      return;
    }
    setFormError('');
    setStep(2);
  };

  const handleExecuteTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedAmount = amount.replace(/\s+/g, '').replace(',', '.');
    const numericAmount = Number(normalizedAmount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError('Veuillez saisir un montant supérieur à 0.');
      return;
    }
    if (numericAmount > selectedAccount.balance) {
      setFormError(
        `Solde insuffisant sur ${selectedAccount.name} (${selectedAccount.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${selectedAccount.currency}).`
      );
      return;
    }

    setFormError('');
    const transfer = executeTransfer({
      accountId: selectedAccount.id,
      beneficiaryName,
      beneficiaryIban,
      beneficiaryEmail,
      amount: numericAmount,
      motif,
    });

    setCompletedTransfer(transfer);
    setStep(3);

    if (transfer.beneficiaryEmail) {
      await dispatchSmtpReceipt(transfer);
    }
  };

  const handleDownloadReceipt = () => {
    if (!completedTransfer) return;
    const content = [
      'UBS SUISSE — AVIS DE VIREMENT',
      `Référence : ${completedTransfer.reference}`,
      `Date      : ${new Date(completedTransfer.executedAt).toLocaleString('fr-FR')}`,
      `Émetteur  : ${profile.fullName} (${completedTransfer.senderIban})`,
      `Bénéficiaire : ${completedTransfer.beneficiaryName}`,
      `IBAN         : ${completedTransfer.beneficiaryIban}`,
      `E-mail       : ${completedTransfer.beneficiaryEmail}`,
      `Montant      : ${completedTransfer.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${completedTransfer.currency}`,
      `Motif        : ${completedTransfer.motif}`,
      `Statut SMTP  : ${
        completedTransfer.receiptStatus === 'sent'
          ? `Envoyé (${completedTransfer.receiptMessageId || 'OK'})`
          : completedTransfer.receiptError || 'En attente'
      }`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${completedTransfer.reference}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetFlow = () => {
    setStep(1);
    setBeneficiaryName('');
    setBeneficiaryIban('');
    setBeneficiaryEmail('');
    setAmount('');
    setMotif('');
    setFormError('');
    setCompletedTransfer(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111317]">Nouveau Virement</h2>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>Virements autorisés</span>
        </span>
      </div>

      {/* Step Indicator */}
      <div className="grid grid-cols-3 gap-2 bg-white border border-neutral-200 rounded-xl p-1.5 text-xs font-medium">
        <div
          className={`py-2 px-3 rounded-lg text-center transition-colors ${
            step === 1 ? 'bg-[#111317] text-white' : 'text-neutral-500'
          }`}
        >
          1. Bénéficiaire
        </div>
        <div
          className={`py-2 px-3 rounded-lg text-center transition-colors ${
            step === 2 ? 'bg-[#111317] text-white' : 'text-neutral-500'
          }`}
        >
          2. Montant
        </div>
        <div
          className={`py-2 px-3 rounded-lg text-center transition-colors ${
            step === 3 ? 'bg-[#111317] text-white' : 'text-neutral-500'
          }`}
        >
          3. Confirmation
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-5">
            <h3 className="font-display text-lg font-bold text-[#111317]">
              Détails du bénéficiaire
            </h3>

            <div>
              <label
                htmlFor="debit-account"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Compte à débiter
              </label>
              <select
                id="debit-account"
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
                className="w-full border border-neutral-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-[#111317] font-mono tabular-nums focus:outline-none focus:border-[#E60000]"
              >
                {accounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} · {acc.iban} ({acc.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} {acc.currency})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="beneficiary-name"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Nom du bénéficiaire
                </label>
                <div className="relative">
                  <input
                    id="beneficiary-name"
                    type="text"
                    value={beneficiaryName}
                    onChange={(e) => setBeneficiaryName(e.target.value)}
                    placeholder="Ex. Lukas Schneider"
                    className="w-full border border-neutral-300 rounded-lg pl-9 pr-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E60000]"
                  />
                  <User
                    className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="beneficiary-iban"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  IBAN du bénéficiaire
                </label>
                <div className="relative">
                  <input
                    id="beneficiary-iban"
                    type="text"
                    value={beneficiaryIban}
                    onChange={(e) => setBeneficiaryIban(e.target.value.toUpperCase())}
                    placeholder="DE89 3704 0044 0532 0130 00"
                    className="w-full border border-neutral-300 rounded-lg pl-3.5 pr-9 py-2.5 text-sm font-mono focus:outline-none focus:border-[#E60000]"
                  />
                  <Search
                    className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="beneficiary-email"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                E-mail du bénéficiaire <span className="font-normal text-neutral-400">(optionnel)</span>
              </label>
              <div className="relative">
                <input
                  id="beneficiary-email"
                  type="email"
                  value={beneficiaryEmail}
                  onChange={(e) => setBeneficiaryEmail(e.target.value)}
                  placeholder="beneficiaire@exemple.com"
                  className="w-full border border-neutral-300 rounded-lg pl-9 pr-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E60000]"
                />
                <Mail
                  className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#E60000]" role="alert">
                {formError}
              </p>
            )}

            <div className="pt-4 border-t border-neutral-100 flex justify-end">
              <button
                type="button"
                onClick={handleNextStep1}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
              >
                <span>Continuer</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleExecuteTransfer} className="space-y-5">
            <h3 className="font-display text-lg font-bold text-[#111317]">
              Montant et référence
            </h3>

            <div>
              <label
                htmlFor="transfer-amount"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Montant ({selectedAccount.currency})
              </label>
              <input
                id="transfer-amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full border border-neutral-300 rounded-lg px-4 py-3 text-2xl font-mono font-bold tabular-nums focus:outline-none focus:border-[#E60000]"
              />
              <p className="text-xs text-neutral-500 mt-1.5 font-mono tabular-nums">
                Solde disponible :{' '}
                {selectedAccount.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}{' '}
                {selectedAccount.currency}
              </p>
            </div>

            <div>
              <label
                htmlFor="transfer-motif"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Motif / Référence
              </label>
              <textarea
                id="transfer-motif"
                rows={3}
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
                placeholder="Ex. Règlement facture #2026-04"
                className="w-full border border-neutral-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E60000] resize-none"
              />
            </div>

            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500">Bénéficiaire</span>
                <span className="font-semibold text-[#111317]">{beneficiaryName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">IBAN</span>
                <span className="font-mono text-[#111317]">{beneficiaryIban}</span>
              </div>
              {beneficiaryEmail.trim() && (
                <div className="flex justify-between">
                  <span className="text-neutral-500">E-mail de confirmation</span>
                  <span className="font-medium text-[#111317]">{beneficiaryEmail}</span>
                </div>
              )}
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#E60000]" role="alert">
                {formError}
              </p>
            )}

            <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep(1);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Retour</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#E60000] text-white text-sm font-semibold rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Exécuter le virement</span>
              </button>
            </div>
          </form>
        )}

        {step === 3 && completedTransfer && (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-[#111317]">Virement effectué</h3>
              <p className="text-sm text-neutral-600 mt-1">
                Référence d’opération :{' '}
                <span className="font-mono font-semibold text-[#111317]">
                  {completedTransfer.reference}
                </span>
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">Montant exécuté</span>
                <span className="font-mono font-bold text-[#111317] tabular-nums">
                  {completedTransfer.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}{' '}
                  {completedTransfer.currency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Bénéficiaire</span>
                <span className="font-semibold text-[#111317]">
                  {completedTransfer.beneficiaryName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">IBAN</span>
                <span className="font-mono text-xs text-[#111317]">
                  {completedTransfer.beneficiaryIban}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Motif</span>
                <span className="text-[#111317]">{completedTransfer.motif}</span>
              </div>
            </div>

            {/* SMTP Dispatch Status Panel (only shown if beneficiary email provided) */}
            {completedTransfer.beneficiaryEmail && completedTransfer.receiptStatus !== 'skipped' && (
              <div
                className={`rounded-xl border p-4 flex items-start gap-3 ${
                  isSending || completedTransfer.receiptStatus === 'pending'
                    ? 'bg-neutral-50 border-neutral-200 text-neutral-800'
                    : completedTransfer.receiptStatus === 'sent'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-neutral-50 border-neutral-200 text-neutral-800'
                }`}
              >
                {isSending || completedTransfer.receiptStatus === 'pending' ? (
                  <RefreshCw className="w-5 h-5 animate-spin text-neutral-600 shrink-0 mt-0.5" />
                ) : completedTransfer.receiptStatus === 'sent' ? (
                  <Mail className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 text-xs leading-relaxed">
                  {isSending || completedTransfer.receiptStatus === 'pending' ? (
                    <>
                      <p className="font-semibold">
                        Envoi de l’avis par e-mail en cours...
                      </p>
                      <p className="mt-0.5">Destinataire : {completedTransfer.beneficiaryEmail}</p>
                    </>
                  ) : completedTransfer.receiptStatus === 'sent' ? (
                    <>
                      <p className="font-semibold">
                        Confirmation envoyée à {completedTransfer.beneficiaryEmail}
                      </p>
                      {completedTransfer.receiptMessageId && (
                        <p className="mt-0.5 font-mono text-[11px]">
                          ID : {completedTransfer.receiptMessageId}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="font-semibold">Envoi de l’e-mail non abouti</p>
                      <p className="mt-0.5 text-neutral-600">{completedTransfer.receiptError}</p>
                      <button
                        type="button"
                        onClick={() => dispatchSmtpReceipt(completedTransfer)}
                        className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#E60000] underline cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Réessayer l’envoi</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-neutral-200 rounded-lg text-sm font-medium text-[#111317] hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Télécharger l’avis</span>
              </button>
              <button
                type="button"
                onClick={resetFlow}
                className="flex-1 px-4 py-2.5 bg-[#E60000] text-white text-sm font-semibold rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
              >
                Effectuer un autre virement
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
