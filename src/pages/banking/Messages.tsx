import React, { useState } from 'react';
import { Send, Search, Star, Trash2, FileText, Download, X } from 'lucide-react';
import clsx from 'clsx';
import { useBanking, BankMessage } from '../../context/BankingContext';

export function Messages() {
  const {
    messages,
    selectAndReadMessage,
    toggleStarMessage,
    deleteMessage,
    replyToMessage,
    sendNewMessage,
  } = useBanking();

  const [selectedId, setSelectedId] = useState<string>(messages[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  const filteredMessages = messages.filter(
    (m) =>
      m.subject.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      m.sender.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const activeMessage: BankMessage | undefined =
    messages.find((m) => m.id === selectedId) ?? filteredMessages[0];

  const handleSelect = (msg: BankMessage) => {
    setSelectedId(msg.id);
    selectAndReadMessage(msg.id);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMessage || !replyText.trim()) return;
    replyToMessage(activeMessage.id, replyText);
    setReplyText('');
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeSubject.trim() || !composeBody.trim()) return;
    sendNewMessage(composeSubject, composeBody);
    setComposeSubject('');
    setComposeBody('');
    setComposeOpen(false);
  };

  const handleDownloadAttachment = (attachment: NonNullable<BankMessage['attachment']>) => {
    const blob = new Blob([attachment.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = attachment.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#111317]">Messagerie Sécurisée</h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Échanges chiffrés avec votre conseiller et les services UBS Suisse
        </p>
      </div>

      <div className="min-h-[600px] md:h-[calc(100vh-200px)] flex flex-col md:flex-row bg-white rounded-xl border border-neutral-200 overflow-hidden">
        {/* Left List */}
        <div className="w-full md:w-80 lg:w-96 border-b md:border-b-0 md:border-r border-neutral-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-neutral-200 space-y-3">
            <button
              type="button"
              onClick={() => setComposeOpen(true)}
              className="w-full py-2.5 bg-[#E60000] text-white rounded-lg text-sm font-medium hover:bg-[#C20000] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Nouveau message</span>
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher..."
                className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-[#E60000]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-neutral-100">
            {filteredMessages.length === 0 ? (
              <p className="p-6 text-center text-xs text-neutral-500">Aucun message trouvé.</p>
            ) : (
              filteredMessages.map((msg) => (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelect(msg)}
                  className={clsx(
                    'w-full text-left p-4 hover:bg-neutral-50 transition-colors cursor-pointer block',
                    activeMessage?.id === msg.id && 'bg-neutral-100/80',
                    msg.unread && 'bg-red-50/40'
                  )}
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <span className={clsx('text-xs', msg.unread ? 'font-bold text-[#111317]' : 'font-medium text-neutral-700')}>
                      {msg.sender}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400 tabular-nums shrink-0">{msg.date}</span>
                  </div>
                  <p className={clsx('text-sm truncate mb-0.5', msg.unread ? 'font-semibold text-[#111317]' : 'text-neutral-800')}>
                    {msg.subject}
                  </p>
                  <p className="text-xs text-neutral-500 line-clamp-1">{msg.preview}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right Reading Pane */}
        {activeMessage ? (
          <div className="flex-1 flex flex-col min-w-0">
            <div className="p-5 sm:p-6 border-b border-neutral-200 flex justify-between items-start gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-[#111317] truncate">
                  {activeMessage.subject}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  <span className="font-medium text-neutral-800">{activeMessage.sender}</span>{' '}
                  <span>&lt;{activeMessage.senderEmail}&gt;</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono tabular-nums">{activeMessage.date}</span>
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleStarMessage(activeMessage.id)}
                  className={clsx(
                    'p-2 rounded-lg transition-colors cursor-pointer',
                    activeMessage.starred
                      ? 'text-amber-500 bg-amber-50'
                      : 'text-neutral-400 hover:text-amber-500 hover:bg-neutral-100'
                  )}
                  aria-label="Marquer comme important"
                >
                  <Star className="w-4 h-4" fill={activeMessage.starred ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const remaining = messages.filter((m) => m.id !== activeMessage.id);
                    deleteMessage(activeMessage.id);
                    setSelectedId(remaining[0]?.id ?? '');
                  }}
                  className="p-2 text-neutral-400 hover:text-[#E60000] hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  aria-label="Supprimer ce message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4">
              {activeMessage.body.map((paragraph, index) => (
                <p key={index} className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
                  {paragraph}
                </p>
              ))}

              {activeMessage.attachment && (
                <div className="pt-4 border-t border-neutral-100">
                  <div className="inline-flex items-center gap-3 p-3 bg-neutral-50 rounded-lg border border-neutral-200 max-w-sm w-full">
                    <div className="w-9 h-9 bg-red-50 text-[#E60000] rounded-lg flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#111317] truncate">
                        {activeMessage.attachment.name}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-500 tabular-nums">
                        {activeMessage.attachment.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadAttachment(activeMessage.attachment!)}
                      className="p-1.5 text-neutral-500 hover:text-[#111317] cursor-pointer"
                      aria-label="Télécharger la pièce jointe"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {activeMessage.replies.length > 0 && (
                <div className="pt-4 border-t border-neutral-200 space-y-3">
                  {activeMessage.replies.map((rep) => (
                    <div key={rep.id} className="bg-neutral-50 border border-neutral-200 rounded-lg p-3.5">
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="font-semibold text-[#111317]">{rep.author}</span>
                        <span className="font-mono text-neutral-400 tabular-nums">{rep.time}</span>
                      </div>
                      <p className="text-sm text-neutral-700">{rep.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleSendReply} className="p-4 border-t border-neutral-200 bg-neutral-50/50">
              <div className="flex gap-2">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={2}
                  placeholder="Écrivez votre réponse au conseiller..."
                  className="flex-1 border border-neutral-300 bg-white rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#E60000] resize-none"
                />
                <button
                  type="submit"
                  className="px-4 bg-[#E60000] text-white rounded-lg hover:bg-[#C20000] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Envoyer la réponse"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8 text-sm text-neutral-500">
            Sélectionnez un message pour le consulter.
          </div>
        )}
      </div>

      {composeOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setComposeOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 border border-neutral-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#111317]">Nouveau message sécurisé</h3>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleComposeSubmit} className="space-y-4">
              <div>
                <label htmlFor="compose-subject" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Objet
                </label>
                <input
                  id="compose-subject"
                  type="text"
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  placeholder="Ex. Demande d'entretien ou pièce justificative"
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#E60000]"
                />
              </div>
              <div>
                <label htmlFor="compose-body" className="block text-xs font-semibold text-neutral-700 mb-1">
                  Message pour Dr. Lukas Weber
                </label>
                <textarea
                  id="compose-body"
                  rows={4}
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  placeholder="Rédigez votre message..."
                  className="w-full border border-neutral-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#E60000] resize-none"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#E60000] text-white text-sm font-medium rounded-lg hover:bg-[#C20000] transition-colors cursor-pointer"
                >
                  Envoyer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
