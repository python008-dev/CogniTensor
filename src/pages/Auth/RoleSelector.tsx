import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Shield, BarChart3, Users } from 'lucide-react';
import type { UserRole } from '../../types';

const roles = [
  {
    id: 'admin',
    title: 'Administrator',
    description: 'Manage entire platform, users, and settings',
    icon: Shield,
    color: 'from-blue-500 to-cyan-500',
    features: ['Full system access', 'User management', 'Analytics', 'Settings control'],
  },
  {
    id: 'manager',
    title: 'Manager',
    description: 'Create projects and manage team assignments',
    icon: BarChart3,
    color: 'from-purple-500 to-pink-500',
    features: ['Create projects', 'Team management', 'Match employees', 'Reports'],
  },
  {
    id: 'employee',
    title: 'Employee',
    description: 'View profile, skills, and assigned projects',
    icon: Users,
    color: 'from-green-500 to-emerald-500',
    features: ['Skill management', 'Project assignment', 'Performance tracking', 'Certifications'],
  },
];

export function RoleSelectorPage() {
  const navigate = useNavigate();
  const { switchRole } = useAuthStore();

  const handleSelectRole = (role: UserRole) => {
    switchRole(role);
    const paths = {
      admin: '/admin',
      manager: '/manager',
      employee: '/employee',
    };
    navigate(paths[role]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">Select Your Role</h1>
        <p className="text-white/70 text-lg">Choose how you'd like to experience CogniTensor</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {roles.map((role, index) => {
          const Icon = role.icon;
          return (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-white/10 bg-white/10 backdrop-blur-md hover:border-white/20 transition-all h-full group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${role.color} mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2">{role.title}</h3>
                  <p className="text-white/70 text-sm mb-4 flex-1">{role.description}</p>

                  <div className="space-y-2 mb-6">
                    {role.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="text-green-400 mt-0.5">✓</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => handleSelectRole(role.id as UserRole)}
                    className={`w-full bg-gradient-to-r ${role.color} hover:opacity-90 transition-all text-white font-semibold`}
                  >
                    Enter as {role.title}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-white/50 text-sm mt-8"
      >
        You can switch roles anytime from the dashboard
      </motion.p>
    </motion.div>
  );
}
