import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  ArrowRightLeft,
  List,
  FileText,
  User,
  Mail,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  AlertTriangle,
  Info,
} from 'lucide-react';
import clsx from 'clsx';
import { UbsLogo } from '../components/UbsLogo';
import { useBanking } from '../context/BankingContext';

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': 'Tableau de bord',
  '/dashboard/accounts': 'Mes Comptes',
  '/dashboard/transfers': 'Virements',
  '/dashboard/transactions': 'Mes Opérations',
  '/dashboard/documents': 'Mes Documents',
  '/dashboard/profile': 'Mon Profil',
  '/dashboard/messages': 'Messagerie',
  '/dashboard/settings': 'Paramètres',
};

const SidebarItem = ({
  to,
  icon: Icon,
  label,
  badge,
}: {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  badge?: number;
}) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={clsx(
        'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors duration-150 mb-0.5 whitespace-nowrap',
        isActive
          ? 'bg-[#E60000]/8 text-[#E60000] font-semibold'
          : 'text-neutral-600 hover:bg-neutral-100 hover:text-[#111317]'
      )}
    >
      <span className="flex items-center gap-3 min-w-0">
        <Icon className={clsx('w-4 h-4 shrink-0', isActive ? 'text-[#E60000]' : 'text-neutral-400')} />
        <span className="truncate">{label}</span>
      </span>
      {typeof badge === 'number' && badge > 0 && (
        <span className="text-xs font-mono font-semibold text-[#E60000] tabular-nums">{badge}</span>
      )}
    </Link>
  );
};

export function BankingLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, messages, notifications, markAllNotificationsRead } = useBanking();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadMessagesCount = messages.filter((m) => m.unread).length;
  const unreadNotifsCount = notifications.filter((n) => !n.read).length;
  const currentTitle = ROUTE_TITLES[location.pathname] ?? 'Espace Client';

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setNotifOpen(false);
  }, [location]);

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      {/* Mobile Sidebar Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'bg-white border-r border-neutral-200 flex flex-col fixed md:sticky top-0 h-screen z-40 transition-transform duration-200 w-64 shrink-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="px-6 h-16 border-b border-neutral-200 flex justify-between items-center shrink-0">
          <Link to="/dashboard" className="group">
            <UbsLogo />
          </Link>
          <button
            type="button"
            className="md:hidden p-2 text-neutral-500 hover:text-neutral-900 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-0.5">
            <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Tableau de bord" />
            <SidebarItem to="/dashboard/accounts" icon={Wallet} label="Mes Comptes" />
            <SidebarItem to="/dashboard/transfers" icon={ArrowRightLeft} label="Virements" />
            <SidebarItem to="/dashboard/transactions" icon={List} label="Mes Opérations" />
            <SidebarItem to="/dashboard/documents" icon={FileText} label="Mes Documents" />
          </div>

          <div className="mt-7 pt-5 border-t border-neutral-200">
            <p className="px-3.5 text-xs font-medium text-neutral-400 mb-2">Espace personnel</p>
            <SidebarItem to="/dashboard/profile" icon={User} label="Mon Profil" />
            <SidebarItem
              to="/dashboard/messages"
              icon={Mail}
              label="Messagerie"
              badge={unreadMessagesCount}
            />
            <SidebarItem to="/dashboard/settings" icon={Settings} label="Paramètres" />
          </div>
        </nav>

        <div className="p-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3.5 py-2.5 w-full text-left text-sm text-neutral-600 hover:bg-red-50 hover:text-[#E60000] rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-neutral-200 h-16 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="md:hidden p-2 -ml-2 text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-neutral-400 hidden sm:inline">UBS · Suisse 🇨🇭</span>
              <span className="text-neutral-300 hidden sm:inline" aria-hidden="true">/</span>
              <h1 className="font-display font-semibold text-[#111317] truncate">{currentTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="p-2.5 text-neutral-600 hover:text-[#111317] hover:bg-neutral-100 rounded-lg transition-colors relative cursor-pointer"
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="sr-only">{unreadNotifsCount} notifications non lues</span>
              )}
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 text-[10px] leading-none font-mono font-bold text-white bg-[#E60000] rounded px-1 py-0.5 tabular-nums">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white border border-neutral-200 rounded-xl shadow-lg z-30 overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
                  <span className="font-display font-semibold text-sm text-[#111317]">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-[#E60000] hover:underline cursor-pointer"
                  >
                    Tout marquer comme lu
                  </button>
                </div>
                <div className="divide-y divide-neutral-100 max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={clsx('p-4 flex items-start gap-3', !n.read && 'bg-neutral-50')}>
                      {n.severity === 'alert' ? (
                        <AlertTriangle className="w-4 h-4 text-[#E60000] shrink-0 mt-0.5" />
                      ) : (
                        <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#111317]">{n.title}</p>
                        <p className="text-xs text-neutral-600 mt-0.5 leading-relaxed">{n.detail}</p>
                        <p className="text-[11px] text-neutral-400 mt-1 font-mono tabular-nums">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Link
              to="/dashboard/profile"
              className="flex items-center gap-2.5 pl-3 border-l border-neutral-200 hover:opacity-85 transition-opacity"
            >
              <div className="w-8 h-8 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-700 shrink-0">
                ML
              </div>
              <span className="text-sm font-medium text-[#111317] hidden sm:block whitespace-nowrap">
                {profile.fullName}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Mobile Bottom Navigation (kept compact <= 15% viewport height) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 z-20 px-2 py-1.5 flex justify-around items-center">
          <Link
            to="/dashboard"
            className={clsx(
              'flex flex-col items-center justify-center py-1 px-2 text-[11px] font-medium min-h-[44px]',
              location.pathname === '/dashboard' ? 'text-[#E60000]' : 'text-neutral-500'
            )}
          >
            <LayoutDashboard className="w-4 h-4 mb-0.5" />
            <span>Accueil</span>
          </Link>
          <Link
            to="/dashboard/accounts"
            className={clsx(
              'flex flex-col items-center justify-center py-1 px-2 text-[11px] font-medium min-h-[44px]',
              location.pathname === '/dashboard/accounts' ? 'text-[#E60000]' : 'text-neutral-500'
            )}
          >
            <Wallet className="w-4 h-4 mb-0.5" />
            <span>Comptes</span>
          </Link>
          <Link
            to="/dashboard/transfers"
            className={clsx(
              'flex flex-col items-center justify-center py-1 px-2 text-[11px] font-medium min-h-[44px]',
              location.pathname === '/dashboard/transfers' ? 'text-[#E60000]' : 'text-neutral-500'
            )}
          >
            <ArrowRightLeft className="w-4 h-4 mb-0.5" />
            <span>Virements</span>
          </Link>
          <Link
            to="/dashboard/messages"
            className={clsx(
              'flex flex-col items-center justify-center py-1 px-2 text-[11px] font-medium min-h-[44px]',
              location.pathname === '/dashboard/messages' ? 'text-[#E60000]' : 'text-neutral-500'
            )}
          >
            <Mail className="w-4 h-4 mb-0.5" />
            <span>Messages</span>
          </Link>
          <Link
            to="/dashboard/profile"
            className={clsx(
              'flex flex-col items-center justify-center py-1 px-2 text-[11px] font-medium min-h-[44px]',
              location.pathname === '/dashboard/profile' ? 'text-[#E60000]' : 'text-neutral-500'
            )}
          >
            <User className="w-4 h-4 mb-0.5" />
            <span>Profil</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
