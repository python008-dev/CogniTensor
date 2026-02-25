import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Users,
  LogOut,
  Menu,
  X,
  Zap,
  CheckSquare,
  BarChart3,
  FileText,
  Shield,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore, useSidebarStore } from '../../store';
import { Button } from '../ui/Button';
import { cn } from '../../utils';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  roles: string[];
  badge?: string;
}

const adminNavItems: NavItem[] = [
  { icon: <Home className="w-5 h-5" />, label: 'Dashboard', path: '/admin', roles: ['admin'] },
  { icon: <Users className="w-5 h-5" />, label: 'Employees', path: '/admin/employees', roles: ['admin'] },
  { icon: <Zap className="w-5 h-5" />, label: 'Skills', path: '/admin/skills', roles: ['admin'] },
  { icon: <CheckSquare className="w-5 h-5" />, label: 'Projects', path: '/admin/projects', roles: ['admin'] },
  { icon: <FileText className="w-5 h-5" />, label: 'Certifications', path: '/admin/certifications', roles: ['admin'] },
  { icon: <BarChart3 className="w-5 h-5" />, label: 'Analytics', path: '/admin/analytics', roles: ['admin'] },
  { icon: <Shield className="w-5 h-5" />, label: 'Settings', path: '/admin/settings', roles: ['admin'] },
];

const managerNavItems: NavItem[] = [
  { icon: <Home className="w-5 h-5" />, label: 'Dashboard', path: '/manager', roles: ['manager'] },
  { icon: <CheckSquare className="w-5 h-5" />, label: 'Projects', path: '/manager/projects', roles: ['manager'] },
  { icon: <Users className="w-5 h-5" />, label: 'Team', path: '/manager/team', roles: ['manager'] },
  { icon: <FileText className="w-5 h-5" />, label: 'Matches', path: '/manager/matches', roles: ['manager'] },
];

const employeeNavItems: NavItem[] = [
  { icon: <Home className="w-5 h-5" />, label: 'Dashboard', path: '/employee', roles: ['employee'] },
  { icon: <FileText className="w-5 h-5" />, label: 'Profile', path: '/employee/profile', roles: ['employee'] },
  { icon: <Zap className="w-5 h-5" />, label: 'Skills', path: '/employee/skills', roles: ['employee'] },
  { icon: <CheckSquare className="w-5 h-5" />, label: 'Feedback', path: '/employee/feedback', roles: ['employee'] },
  { icon: <BarChart3 className="w-5 h-5" />, label: 'Projects', path: '/employee/projects', roles: ['employee'] },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { isOpen, toggle } = useSidebarStore();

  if (!user) return null;

  let navItems = adminNavItems;
  if (user.role === 'manager') navItems = managerNavItems;
  if (user.role === 'employee') navItems = employeeNavItems;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggle}
        className="fixed top-4 left-4 z-50 lg:hidden"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={toggle}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className={cn(
          'fixed left-0 top-0 h-screen w-72 border-r border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60',
          'z-40 flex flex-col',
          'hidden lg:flex',
          'lg:translate-x-0 lg:relative'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-border p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
            <span className="text-white font-bold text-lg">CT</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg">CogniTensor</span>
            <span className="text-xs text-muted-foreground">Smart Matching</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <div className="space-y-2">
            {navItems.map((item, index) => (
              <motion.button
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  navigate(item.path);
                  if (window.innerWidth < 1024) toggle();
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-colors',
                  isActive(item.path)
                    ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                {item.icon}
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 font-bold">
                    {item.badge}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </nav>

        {/* User Info and Logout */}
        <div className="border-t border-border p-4 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="flex-1">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-muted-foreground"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </motion.aside>
    </>
  );
}
