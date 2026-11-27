import React, { useState } from 'react';
import { Search, Download, ListFilter } from 'lucide-react';
import { useBanking } from '../../context/BankingContext';

export function Transactions() {
  const { accounts, transfers } = useBanking();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [exportNotice, setExportNotice] = useState('');

  const filteredTransfers = transfers.filter((trf) => {
    const matchesAccount = selectedAccount === 'all' || trf.accountId === selectedAccount;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      trf.beneficiaryName.toLowerCase().includes(q) ||
      trf.reference.toLowerCase().includes(q) ||
      trf.motif.toLowerCase().includes(q) ||
      trf.beneficiaryEmail.toLowerCase().includes(q);
    return matchesAccount && matchesQuery;
  });

  const handleExportCsv = () => {
    const rows = [
      'Reference,Date,Compte,Beneficiaire,IBAN,Email,Motif,Montant,Devise,Statut_SMTP',
      ...filteredTransfers.map((trf) =>
        [
          trf.reference,
          new Date(trf.executedAt).toLocaleString('fr-FR'),
          trf.accountName,
          trf.beneficiaryName,
          trf.beneficiaryIban,
          trf.beneficiaryEmail,
          trf.motif.replace(/,/g, ' '),
          trf.amount.toFixed(2),
          trf.currency,
          trf.receiptStatus,
        ].join(',')
      ),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'UBS_Operations_2026.csv';
    a.click();
    URL.revokeObjectURL(url);
    setExportNotice('Export CSV téléchargé.');
    setTimeout(() => setExportNotice(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111317]">Mes Opérations</h2>
        </div>
        <div className="flex items-center gap-3">
          {exportNotice && (
            <span className="text-xs font-medium text-emerald-700">{exportNotice}</span>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-[#111317] rounded-lg hover:bg-neutral-50 transition-colors text-sm font-medium cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Exporter CSV</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 border-b border-neutral-200 bg-neutral-50/70 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par bénéficiaire, e-mail, motif ou référence..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-[#E60000]"
            />
          </div>
          <div className="flex items-center gap-2">
            <ListFilter className="w-4 h-4 text-neutral-400 shrink-0 hidden sm:block" aria-hidden="true" />
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full sm:w-auto border border-neutral-200 rounded-lg px-3.5 py-2 bg-white text-sm text-[#111317] focus:outline-none focus:border-[#E60000]"
            >
              <option value="all">Tous les comptes</option>
              {accounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.name} ({acc.currency})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs font-medium text-neutral-500 bg-neutral-50 border-b border-neutral-200">
                <th className="py-3 pl-6 w-40">Date</th>
                <th className="py-3">Bénéficiaire &amp; Motif</th>
                <th className="py-3 pr-6 text-right w-40">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredTransfers.length === 0 ? (
                <tr>
                  <td colSpan={3} className="p-12 text-center">
                    <p className="text-sm font-medium text-[#111317]">
                      {searchQuery
                        ? `Aucune opération ne correspond à « ${searchQuery} ».`
                        : 'Aucune opération enregistrée sur la période sélectionnée.'}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Solde actuel du Compte Privé :{' '}
                      <span className="font-mono tabular-nums">
                        {accounts[0].balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                      </span>
                    </p>
                  </td>
                </tr>
              ) : (
                filteredTransfers.map((trf) => (
                  <tr key={trf.id} className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3.5 pl-6 text-xs font-mono text-neutral-600 tabular-nums">
                      {new Date(trf.executedAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="py-3.5">
                      <p className="text-sm font-medium text-[#111317]">{trf.beneficiaryName}</p>
                      <p className="text-xs text-neutral-500">
                        {trf.reference} · {trf.motif}
                      </p>
                    </td>
                    <td className="py-3.5 pr-6 text-right font-mono font-semibold text-sm text-[#111317] tabular-nums">
                      -{trf.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}{' '}
                      {trf.currency}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
