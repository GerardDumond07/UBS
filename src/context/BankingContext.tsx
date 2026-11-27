import React, { createContext, useContext, useEffect, useState } from 'react';

export interface BankAccount {
  id: string;
  name: string;
  iban: string;
  balance: number;
  blockedAmount: number;
  currency: 'EUR' | 'CHF';
  type: 'checking' | 'savings';
  status: 'active' | 'blocked' | 'inactive';
}

export interface TransferRecord {
  id: string;
  reference: string;
  executedAt: string;
  accountId: string;
  accountName: string;
  senderIban: string;
  beneficiaryName: string;
  beneficiaryIban: string;
  beneficiaryEmail: string;
  amount: number;
  currency: 'EUR' | 'CHF';
  motif: string;
  receiptStatus: 'pending' | 'sent' | 'failed' | 'skipped';
  receiptMessageId?: string;
  receiptError?: string;
}

export interface BankMessage {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  date: string;
  preview: string;
  body: string[];
  attachment?: {
    name: string;
    size: string;
    content: string;
  };
  unread: boolean;
  starred: boolean;
  replies: { id: string; author: string; text: string; time: string }[];
}

export interface BankDocument {
  id: string;
  name: string;
  category: 'Relevés de compte' | 'Avis de crédit' | 'Correspondance' | 'Fiscalité';
  date: string;
  size: string;
  format: 'PDF' | 'TXT';
  content: string;
}

export interface ConnectedDevice {
  id: string;
  name: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  severity: 'alert' | 'info';
}

interface ProfileData {
  firstName: string;
  lastName: string;
  fullName: string;
  country: string;
  nationality: string;
  bankName: string;
  email: string;
  phone: string;
  address: string;
  memberSince: string;
  advisorName: string;
  advisorEmail: string;
}

interface SettingsState {
  twoFactorEnabled: boolean;
  emailNotifications: boolean;
  securityAlerts: boolean;
  language: 'Français' | 'Deutsch' | 'English';
  marketingConsent: boolean;
}

interface BankingContextValue {
  profile: ProfileData;
  updateProfile: (patch: Partial<ProfileData>) => void;
  accounts: BankAccount[];
  blockedAmount: number;
  unlockRequirementLabel: string;
  transfers: TransferRecord[];
  executeTransfer: (input: {
    accountId: string;
    beneficiaryName: string;
    beneficiaryIban: string;
    beneficiaryEmail: string;
    amount: number;
    motif: string;
  }) => TransferRecord;
  updateTransferReceiptStatus: (
    transferId: string,
    patch: Pick<TransferRecord, 'receiptStatus' | 'receiptMessageId' | 'receiptError'>
  ) => void;
  messages: BankMessage[];
  selectAndReadMessage: (id: string) => void;
  toggleStarMessage: (id: string) => void;
  deleteMessage: (id: string) => void;
  replyToMessage: (id: string, text: string) => void;
  sendNewMessage: (subject: string, text: string) => void;
  documents: BankDocument[];
  notifications: NotificationItem[];
  addNotification: (item: Omit<NotificationItem, 'id' | 'read'>) => void;
  markAllNotificationsRead: () => void;
  devices: ConnectedDevice[];
  revokeDevice: (id: string) => void;
  settings: SettingsState;
  updateSettings: (patch: Partial<SettingsState>) => void;
}

const initialProfile: ProfileData = {
  firstName: 'Marie',
  lastName: 'Louperet',
  fullName: 'Marie Louperet',
  country: 'Suisse 🇨🇭',
  nationality: 'Suisse',
  bankName: 'UBS',
  email: 'marie.louperet@bluewin.ch',
  phone: '+41 44 234 11 11',
  address: 'Bahnhofstrasse 45, 8001 Zürich, Suisse',
  memberSince: '2018',
  advisorName: 'Dr. Lukas Weber',
  advisorEmail: 'conseiller@ubs.com',
};

const initialAccounts: BankAccount[] = [
  {
    id: 'acc-private',
    name: 'Compte Privé',
    iban: 'CH56 0023 4567 8901 2345',
    balance: 11670000,
    blockedAmount: 11670000,
    currency: 'EUR',
    type: 'checking',
    status: 'blocked',
  },
  {
    id: 'acc-savings',
    name: 'Compte Épargne',
    iban: 'CH98 0023 4567 8901 9876',
    balance: 0,
    blockedAmount: 0,
    currency: 'CHF',
    type: 'savings',
    status: 'inactive',
  },
  {
    id: 'acc-euro',
    name: 'Compte Euro',
    iban: 'CH12 0023 4567 8901 5678',
    balance: 0,
    blockedAmount: 0,
    currency: 'EUR',
    type: 'checking',
    status: 'inactive',
  },
  {
    id: 'acc-invest',
    name: 'Compte Placement',
    iban: 'CH34 0023 4567 8901 3456',
    balance: 0,
    blockedAmount: 0,
    currency: 'CHF',
    type: 'savings',
    status: 'inactive',
  },
];

const initialTransfers: TransferRecord[] = [
  {
    id: 'trf-seed-1',
    reference: 'UBS-2026-841209',
    executedAt: '2026-11-25T14:20:00.000Z',
    accountId: 'acc-private',
    accountName: 'Compte Privé',
    senderIban: 'CH56 0023 4567 8901 2345',
    beneficiaryName: 'Jean Michel Vidal',
    beneficiaryIban: 'CH93 0076 2011 6238 5295 7',
    beneficiaryEmail: 'jm.vidal@exemple.ch',
    amount: 40000,
    currency: 'EUR',
    motif: 'Virement sortant',
    receiptStatus: 'sent',
  },
  {
    id: 'trf-seed-2',
    reference: 'UBS-2026-841154',
    executedAt: '2026-11-22T09:45:00.000Z',
    accountId: 'acc-private',
    accountName: 'Compte Privé',
    senderIban: 'CH56 0023 4567 8901 2345',
    beneficiaryName: 'Anne Leroy',
    beneficiaryIban: 'FR76 3000 6000 0112 3456 7890 189',
    beneficiaryEmail: 'anne.leroy@exemple.fr',
    amount: 54320,
    currency: 'EUR',
    motif: 'Règlement virement',
    receiptStatus: 'sent',
  },
  {
    id: 'trf-seed-3',
    reference: 'UBS-2026-840982',
    executedAt: '2026-11-18T11:10:00.000Z',
    accountId: 'acc-private',
    accountName: 'Compte Privé',
    senderIban: 'CH56 0023 4567 8901 2345',
    beneficiaryName: 'Assurance maladie',
    beneficiaryIban: 'CH44 0023 0000 1122 3344 5',
    beneficiaryEmail: 'facturation@assurance-suisse.ch',
    amount: 999,
    currency: 'EUR',
    motif: 'Cotisation mensuelle',
    receiptStatus: 'sent',
  },
];

const initialMessages: BankMessage[] = [
  {
    id: 'msg-1',
    sender: 'Conseiller UBS',
    senderEmail: 'conseiller@ubs.com',
    subject: 'Montant bloqué — Procédure de déblocage',
    date: '10:30',
    preview: 'Concernant le déblocage de votre solde de 11 670 000,00 €...',
    body: [
      'Bonjour Madame Louperet,',
      'Votre Compte Privé présente actuellement un solde bloqué de 11 670 000,00 €. Conformément à la procédure de conformité UBS Suisse, veuillez me contacter afin de connaître le montant requis pour débloquer l’intégralité de vos fonds.',
      'Notre entretien téléphonique est confirmé pour demain à 14h00 (Zurich).',
      'Cordialement,\nDr. Lukas Weber — Conseiller UBS Suisse',
    ],
    attachment: {
      name: 'Situation_Patrimoniale_UBS_2026.txt',
      size: '18 KB',
      content:
        'UBS SUISSE - SITUATION PATRIMONIALE\nTitulaire: Marie Louperet\nPays: Suisse\nCompte Privé (CH56 0023 4567 8901 2345): 11 670 000.00 EUR\nMontant bloqué: 11 670 000.00 EUR\nStatut: Bloqué — Montant à régler pour déblocage à confirmer auprès de votre conseiller.\nConseiller dédié: Dr. Lukas Weber (Zurich)\n',
    },
    unread: true,
    starred: true,
    replies: [],
  },
  {
    id: 'msg-2',
    sender: 'Service Client UBS',
    senderEmail: 'support@ubs-ch.example',
    subject: 'Confirmation des opérations récentes #45892',
    date: 'Hier',
    preview: 'Vos virements vers Jean Michel Vidal, Anne Leroy et Assurance maladie...',
    body: [
      'Madame Louperet,',
      'Nous confirmons la prise en compte des dernières écritures sur votre relevé : Jean Michel Vidal (40 000,00 €), Anne Leroy (54 320,00 €) et Assurance maladie (999,00 €).',
      'Le service d’accusé de réception SMTP vers vos bénéficiaires est actif.',
      'Avec nos salutations distinguées,\nService Client UBS Suisse',
    ],
    unread: false,
    starred: false,
    replies: [],
  },
  {
    id: 'msg-3',
    sender: 'Sécurité UBS',
    senderEmail: 'security@ubs-ch.example',
    subject: 'Connexion depuis un nouvel appareil',
    date: '28 Fév',
    preview: 'Une authentification E-Banking a été détectée depuis Zurich, Suisse...',
    body: [
      'Alerte de sécurité UBS,',
      'Une connexion sécurisée à votre espace E-Banking a été effectuée depuis Zurich, Suisse (Navigateur Web vérifié).',
      "Si vous êtes à l'origine de cette connexion, aucune action n'est requise.",
    ],
    unread: false,
    starred: false,
    replies: [],
  },
];

const initialDocuments: BankDocument[] = [
  {
    id: 'doc-1',
    name: 'Avis de blocage conservatoire — 11 670 000 €',
    category: 'Correspondance',
    date: '26 Nov 2026',
    size: '142 KB',
    format: 'TXT',
    content:
      'UBS SUISSE — AVIS OFFICIEL\nTitulaire: Marie Louperet\nPays: Suisse\nBanque: UBS\nMontant bloqué: 11 670 000.00 EUR\n\nVotre compte privé CH56 0023 4567 8901 2345 fait l’objet d’un blocage temporaire. Veuillez contacter votre conseiller Dr. Lukas Weber pour connaître le montant à régler pour débloquer vos fonds.\n',
  },
  {
    id: 'doc-2',
    name: 'Relevé de situation patrimoniale — Q4 2026',
    category: 'Relevés de compte',
    date: '25 Nov 2026',
    size: '310 KB',
    format: 'TXT',
    content:
      'UBS SUISSE — RELEVE PATRIMONIAL\nTitulaire: Marie Louperet\nPays: Suisse\n\nCompte Privé (EUR): 11 670 000.00 EUR (Bloqué: 11 670 000.00 EUR)\nCompte Épargne (CHF): 0.00 CHF\nCompte Euro (EUR): 0.00 EUR\nCompte Placement (CHF): 0.00 CHF\n\nTransactions récentes:\n- Jean Michel Vidal : -40 000.00 EUR\n- Anne Leroy : -54 320.00 EUR\n- Assurance maladie : -999.00 EUR\n',
  },
  {
    id: 'doc-3',
    name: 'Attestation officielle IBAN / BIC',
    category: 'Relevés de compte',
    date: '15 Jan 2026',
    size: '96 KB',
    format: 'TXT',
    content:
      'UBS SUISSE — COORDONNEES BANCAIRES\nTitulaire: Marie Louperet\nIBAN: CH56 0023 4567 8901 2345\nBIC / SWIFT: UBSWCHZH80A\nAgence: Zurich, Suisse\n',
  },
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Montant bloqué : 11 670 000,00 €',
    detail: 'Veuillez contacter votre conseiller UBS pour connaître le montant à pour débloquer.',
    time: 'Aujourd’hui · 09:15',
    read: false,
    severity: 'alert',
  },
  {
    id: 'notif-2',
    title: 'Nouveau message de Dr. Lukas Weber',
    detail: 'Procédure de déblocage et entretien confirmé pour demain à 14h00.',
    time: 'Aujourd’hui · 10:30',
    read: false,
    severity: 'info',
  },
];

const initialDevices: ConnectedDevice[] = [
  {
    id: 'dev-1',
    name: 'Chrome sur macOS · Session actuelle',
    location: 'Zurich, Suisse',
    lastActive: 'Actif maintenant',
    current: true,
  },
  {
    id: 'dev-2',
    name: 'UBS Access App · iPhone 16 Pro',
    location: 'Genève, Suisse',
    lastActive: 'Hier à 18:42',
    current: false,
  },
];

const STORAGE_KEY = 'ubs_suisse_portal_state_v1';

interface PersistedBankingState {
  profile: ProfileData;
  accounts: BankAccount[];
  transfers: TransferRecord[];
  messages: BankMessage[];
  notifications: NotificationItem[];
  devices: ConnectedDevice[];
  settings: SettingsState;
}

function loadPersistedState(): Partial<PersistedBankingState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<PersistedBankingState>) : {};
  } catch {
    return {};
  }
}

const BankingContext = createContext<BankingContextValue | null>(null);

export function BankingProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState<Partial<PersistedBankingState>>(() => loadPersistedState());
  const [profile, setProfile] = useState<ProfileData>(() => initial.profile ?? initialProfile);
  const [accounts, setAccounts] = useState<BankAccount[]>(() =>
    Array.isArray(initial.accounts) && initial.accounts.length > 0 ? initial.accounts : initialAccounts
  );
  const [transfers, setTransfers] = useState<TransferRecord[]>(() =>
    Array.isArray(initial.transfers) ? initial.transfers : initialTransfers
  );
  const [messages, setMessages] = useState<BankMessage[]>(() =>
    Array.isArray(initial.messages) ? initial.messages : initialMessages
  );
  const [documents] = useState<BankDocument[]>(initialDocuments);
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    Array.isArray(initial.notifications) ? initial.notifications : initialNotifications
  );
  const [devices, setDevices] = useState<ConnectedDevice[]>(() =>
    Array.isArray(initial.devices) ? initial.devices : initialDevices
  );
  const [settings, setSettings] = useState<SettingsState>(() =>
    initial.settings ?? {
      twoFactorEnabled: true,
      emailNotifications: true,
      securityAlerts: true,
      language: 'Français',
      marketingConsent: false,
    }
  );

  useEffect(() => {
    try {
      const state: PersistedBankingState = {
        profile,
        accounts,
        transfers,
        messages,
        notifications,
        devices,
        settings,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [profile, accounts, transfers, messages, notifications, devices, settings]);

  const blockedAmount = accounts[0]?.blockedAmount ?? 11670000;
  const unlockRequirementLabel = 'À confirmer auprès de votre conseiller UBS';

  const updateProfile = (patch: Partial<ProfileData>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const executeTransfer: BankingContextValue['executeTransfer'] = (input) => {
    const sourceAccount = accounts.find((a) => a.id === input.accountId) ?? accounts[0];
    const nowIso = new Date().toISOString();
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const record: TransferRecord = {
      id: `trf-${Date.now()}`,
      reference: `UBS-${new Date().getFullYear()}-${randomSuffix}`,
      executedAt: nowIso,
      accountId: sourceAccount.id,
      accountName: sourceAccount.name,
      senderIban: sourceAccount.iban,
      beneficiaryName: input.beneficiaryName.trim(),
      beneficiaryIban: input.beneficiaryIban.trim().toUpperCase(),
      beneficiaryEmail: input.beneficiaryEmail.trim(),
      amount: input.amount,
      currency: sourceAccount.currency,
      motif: input.motif.trim() || 'Virement bancaire',
      receiptStatus: input.beneficiaryEmail.trim() ? 'pending' : 'skipped',
    };

    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === sourceAccount.id
          ? { ...acc, balance: Math.max(0, Number((acc.balance - input.amount).toFixed(2))) }
          : acc
      )
    );
    setTransfers((prev) => [record, ...prev]);
    return record;
  };

  const updateTransferReceiptStatus: BankingContextValue['updateTransferReceiptStatus'] = (
    transferId,
    patch
  ) => {
    setTransfers((prev) =>
      prev.map((trf) => (trf.id === transferId ? { ...trf, ...patch } : trf))
    );
  };

  const selectAndReadMessage = (id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, unread: false } : m)));
  };

  const toggleStarMessage = (id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)));
  };

  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const replyToMessage = (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              replies: [
                ...m.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: profile.fullName,
                  text: trimmed,
                  time: now,
                },
              ],
            }
          : m
      )
    );
  };

  const sendNewMessage = (subject: string, text: string) => {
    const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const newMsg: BankMessage = {
      id: `msg-${Date.now()}`,
      sender: 'Conseiller UBS (Envoyé)',
      senderEmail: profile.advisorEmail,
      subject: subject.trim() || 'Demande client',
      date: now,
      preview: text.trim().slice(0, 72),
      body: [
        `Message envoyé à ${profile.advisorName} (${profile.advisorEmail}) :`,
        text.trim(),
      ],
      unread: false,
      starred: false,
      replies: [],
    };
    setMessages((prev) => [newMsg, ...prev]);
  };

  const addNotification: BankingContextValue['addNotification'] = (item) => {
    setNotifications((prev) => [
      { ...item, id: `notif-${Date.now()}`, read: false },
      ...prev,
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const revokeDevice = (id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
  };

  const updateSettings = (patch: Partial<SettingsState>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  return (
    <BankingContext.Provider
      value={{
        profile,
        updateProfile,
        accounts,
        blockedAmount,
        unlockRequirementLabel,
        transfers,
        executeTransfer,
        updateTransferReceiptStatus,
        messages,
        selectAndReadMessage,
        toggleStarMessage,
        deleteMessage,
        replyToMessage,
        sendNewMessage,
        documents,
        notifications,
        addNotification,
        markAllNotificationsRead,
        devices,
        revokeDevice,
        settings,
        updateSettings,
      }}
    >
      {children}
    </BankingContext.Provider>
  );
}

export function useBanking() {
  const ctx = useContext(BankingContext);
  if (!ctx) {
    throw new Error('useBanking must be used within a BankingProvider');
  }
  return ctx;
}
