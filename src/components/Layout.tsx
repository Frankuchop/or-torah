import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Brain, BarChart3, Trophy, LogOut } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

const navItems = [
  { path: '/', labelKey: 'nav.study', icon: BookOpen },
  { path: '/practice', labelKey: 'nav.practice', icon: Brain },
  { path: '/progress', labelKey: 'nav.progress', icon: BarChart3 },
  { path: '/ranking', labelKey: 'ranking.title', icon: Trophy },
];

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user, isGuest, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="absolute top-0 right-0 w-full flex justify-between items-start py-3 px-4 z-50 pointer-events-none">
        {/* User Profile Area */}
        <div
          className="pointer-events-auto flex items-center gap-3 bg-card/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-primary/20 shadow-sm transition-all hover:border-gold cursor-default"
          title={user ? t('login.saveNote') : ''}
        >
          {user ? (
            <>
              <div className="flex items-center gap-2">
                <span className="text-xl leading-none">{user.avatar}</span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-foreground max-w-[80px] truncate">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-gold font-bold flex items-center gap-0.5">
                    <LogOut className="h-2 w-2 hidden" /> {/* Just to import it early */}
                    {user.points} pts
                  </span>
                </div>
              </div>
              <div className="w-px h-6 bg-border mx-1" />
              <button
                onClick={logout}
                className="text-muted-foreground hover:text-destructive transition-colors p-1"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xl leading-none">👤</span>
              <button
                onClick={logout}
                className="text-xs font-semibold text-primary hover:text-gold transition-colors"
              >
                {t('login.signup')}
              </button>
            </div>
          )}
        </div>

        {/* Language Toggle */}
        <div className="pointer-events-auto">
          <LanguageToggle />
        </div>
      </header>
      <main className="flex-1 pb-20 pt-16">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-around py-2">
          {navItems.map(item => {
            const isActive = item.path === '/'
              ? location.pathname === '/' || location.pathname === '/study'
              : location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-0.5 px-4 py-1.5 transition-all duration-200 ${isActive
                  ? 'text-primary scale-105'
                  : 'text-muted-foreground hover:text-foreground'
                  }`}
                aria-label={t(item.labelKey)}
              >
                <item.icon className={`h-5 w-5 ${isActive ? 'drop-shadow-[0_0_6px_hsl(var(--gold)/0.5)]' : ''}`} />
                <span className="text-xs font-medium font-serif">{t(item.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
