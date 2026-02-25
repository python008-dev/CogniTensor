import { motion } from 'framer-motion';
import { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit, Trash2, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { mockProjects } from '../../data/mockData';
import { formatDate } from '../../utils';

export function AdminProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  const statuses = ['active', 'planning', 'completed', 'on-hold'] as const;
  
  const filteredProjects = mockProjects.filter(proj => {
    const matchesSearch = proj.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || proj.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusBadgeVariant: Record<string, any> = {
    active: 'success',
    planning: 'secondary',
    completed: 'outline',
    'on-hold': 'destructive',
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold">Project Management</h1>
          <p className="text-muted-foreground mt-1">Oversee all projects and track progress</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Projects', value: mockProjects.length, icon: '📊' },
          { label: 'Active', value: mockProjects.filter(p => p.status === 'active').length, icon: '🚀' },
          { label: 'Completed', value: mockProjects.filter(p => p.status === 'completed').length, icon: '✅' },
          { label: 'On Hold', value: mockProjects.filter(p => p.status === 'on-hold').length, icon: '⏸️' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <span className="text-3xl">{stat.icon}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Projects Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Projects</CardTitle>
                <CardDescription>Showing {filteredProjects.length} of {mockProjects.length} projects</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 border border-border rounded-lg hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-semibold">{project.name}</h4>
                        <Badge variant={statusBadgeVariant[project.status] || 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">Manager</p>
                      <p className="font-semibold">{project.manager.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Team</p>
                      <p className="font-semibold">{project.currentTeamSize}/{project.requiredTeamSize}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Budget</p>
                      <p className="font-semibold">${(project.budget / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Match</p>
                      <p className="font-semibold text-green-600">{project.matchAccuracy}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Deadline</p>
                      <p className="font-semibold text-sm">{formatDate(project.deadline)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
