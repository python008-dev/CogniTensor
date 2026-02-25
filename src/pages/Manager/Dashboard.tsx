import { motion } from 'framer-motion';
import { Plus, Users, CheckCircle, AlertCircle, TrendingUp, Target, Clock, DollarSign, Search, Filter, Eye, Edit, Trash2, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { mockProjects, mockMatchResults, mockEmployees } from '../../data/mockData';
import { formatDate } from '../../utils';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function ManagerDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const managerProjects = mockProjects.filter(p => p.status === 'active' || p.status === 'planning');
  const mockProjectsWithPendingMatches = mockProjects.filter(p => p.currentTeamSize < p.requiredTeamSize);
  const totalTeamMembers = mockProjects.reduce((acc, p) => acc + p.currentTeamSize, 0);

  const projectTrendData = [
    { month: 'Jan', active: 3, completed: 2, planning: 1 },
    { month: 'Feb', active: 4, completed: 3, planning: 2 },
    { month: 'Mar', active: 5, completed: 4, planning: 1 },
    { month: 'Apr', active: 4, completed: 5, planning: 2 },
  ];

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
          <h1 className="text-3xl font-bold">Manager Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage projects, teams, and skill matching</p>
        </div>
        <Button onClick={() => navigate('/manager/create-project')} className="gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            label: 'Active Projects', 
            value: managerProjects.filter(p => p.status === 'active').length, 
            icon: TrendingUp, 
            color: 'text-blue-600',
            change: '+2 this month'
          },
          { 
            label: 'Pending Matches', 
            value: mockProjectsWithPendingMatches.length, 
            icon: AlertCircle, 
            color: 'text-orange-600',
            change: '3 awaiting action'
          },
          { 
            label: 'Team Members', 
            value: totalTeamMembers, 
            icon: Users, 
            color: 'text-green-600',
            change: `Out of ${mockProjects.reduce((acc, p) => acc + p.requiredTeamSize, 0)} required`
          },
          { 
            label: 'Avg Match Score', 
            value: '89%', 
            icon: CheckCircle, 
            color: 'text-purple-600',
            change: 'Good accuracy'
          },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                      </div>
                    </div>
                    <div className={`${stat.color} opacity-10 p-3 rounded-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Project Trends</CardTitle>
              <CardDescription>Project status distribution over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="active" fill="#3b82f6" name="Active" />
                  <Bar dataKey="completed" fill="#10b981" name="Completed" />
                  <Bar dataKey="planning" fill="#f59e0b" name="Planning" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Match Quality Trend */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Match Quality</CardTitle>
              <CardDescription>Employee-project match accuracy</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={projectTrendData.map(d => ({ ...d, quality: 85 + Math.random() * 10 }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Line type="monotone" dataKey="quality" stroke="#8b5cf6" name="Quality %" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Projects Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Your Projects</CardTitle>
                <CardDescription>{managerProjects.length} projects in progress</CardDescription>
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
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {managerProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border border-border rounded-lg p-5 hover:shadow-md hover:border-primary/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-lg">{project.name}</h4>
                        <Badge variant={project.status === 'active' ? 'success' : 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/manager/projects/${project.id}`)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Team</p>
                      </div>
                      <p className="font-semibold">{project.currentTeamSize}/{project.requiredTeamSize}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Match</p>
                      </div>
                      <p className="font-semibold">{project.matchAccuracy}%</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Budget</p>
                      </div>
                      <p className="font-semibold">${(project.budget / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Deadline</p>
                      </div>
                      <p className="font-semibold text-sm">{formatDate(project.deadline)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Skills Required</p>
                      <div className="flex flex-wrap gap-1">
                        {project.requiredSkills.slice(0, 2).map((skill) => (
                          <Badge key={skill.id} variant="outline" className="text-xs">
                            {skill.name}
                          </Badge>
                        ))}
                        {project.requiredSkills.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.requiredSkills.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="default"
                      onClick={() => navigate(`/manager/projects/${project.id}`)}
                    >
                      View Details
                    </Button>
                    {project.status === 'planning' && (
                      <Button size="sm" variant="outline">
                        Find Matches
                      </Button>
                    )}
                    {project.currentTeamSize < project.requiredTeamSize && (
                      <Button size="sm" variant="secondary">
                        Add Team Members ({project.requiredTeamSize - project.currentTeamSize})
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Matches */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Matches</CardTitle>
            <CardDescription>Latest employee-project matching results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-0 divide-y divide-border border border-border rounded-lg overflow-hidden">
              {mockMatchResults.slice(0, 6).map((match) => (
                <div key={`${match.employeeId}-${match.projectId}`} className="p-4 hover:bg-accent/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <img
                        src={match.employee.avatar}
                        alt={match.employee.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{match.employee.name}</p>
                        <p className="text-sm text-muted-foreground">{match.employee.department}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{match.matchPercentage}%</div>
                        <p className="text-xs text-muted-foreground">match score</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2 flex-wrap">
                    {match.matchedSkills.slice(0, 3).map((skill) => (
                      <Badge key={skill.id} variant="success" className="text-xs">
                        ✓ {skill.name}
                      </Badge>
                    ))}
                    {match.missingSkills.length > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        Missing: {match.missingSkills[0].name}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Team Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>Employees assigned to your projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockEmployees.slice(0, 8).map((emp) => (
                <div key={emp.id} className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                  <div className="text-center mb-3">
                    <img
                      src={emp.avatar}
                      alt={emp.name}
                      className="w-12 h-12 rounded-full mx-auto mb-2"
                    />
                    <h4 className="font-semibold text-sm">{emp.name}</h4>
                    <p className="text-xs text-muted-foreground">{emp.department}</p>
                  </div>
                  <Badge variant={emp.status === 'active' ? 'success' : 'destructive'} className="w-full text-center">
                    {emp.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
