import React, { useState } from 'react';
import { FileText, Download, Search, Eye, X } from 'lucide-react';
import { useBanking, BankDocument } from '../../context/BankingContext';

export function Documents() {
  const { documents } = useBanking();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewDoc, setPreviewDoc] = useState<BankDocument | null>(null);

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesQuery = doc.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleDownload = (doc: BankDocument) => {
    const blob = new Blob([doc.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.name.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#111317]">Mes Documents</h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Relevés officiels, attestations IBAN et avis de conformité
        </p>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un document..."
              className="w-full pl-9 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-[#E60000]"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-neutral-200 rounded-lg px-3.5 py-2 bg-neutral-50 text-sm text-[#111317] focus:outline-none focus:border-[#E60000]"
          >
            <option value="all">Tous les types</option>
            <option value="Relevés de compte">Relevés de compte</option>
            <option value="Avis de crédit">Avis de crédit</option>
            <option value="Correspondance">Correspondance</option>
            <option value="Fiscalité">Fiscalité</option>
          </select>
        </div>
      </div>

      {filteredDocs.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-xl border border-neutral-200">
          <p className="text-sm font-medium text-[#111317]">Aucun document disponible pour ces critères.</p>
          <p className="text-xs text-neutral-500 mt-1">
            Modifiez votre recherche ou réinitialisez le filtre de catégorie.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-neutral-200 divide-y divide-neutral-100">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 hover:bg-neutral-50/70 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-600 shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-sm text-[#111317] truncate">{doc.name}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mt-0.5">
                    <span>{doc.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{doc.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{doc.size}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 border border-neutral-200 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Consulter</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#111317] rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Télécharger</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {previewDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">{previewDoc.category} · {previewDoc.date}</p>
                <h3 className="font-display font-bold text-lg text-[#111317]">{previewDoc.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-lg p-4 text-xs font-mono text-neutral-800 whitespace-pre-wrap leading-relaxed mb-5">
              {previewDoc.content}
            </pre>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => handleDownload(previewDoc)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Télécharger</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
