import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Award, Clock, Star, FileText, MessageSquare, Download, Share2, Eye, Calendar, MapPin, Users as UsersIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { mockEmployees, mockProjects, mockCertifications, mockFeedback, mockSkills } from '../../data/mockData';
import { formatDate } from '../../utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

export function EmployeeDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'feedback'>('overview');
  const currentEmployee = mockEmployees[0];
  const assignedProjects = mockProjects.filter(p => p.team.some(t => t.id === currentEmployee.id));
  
  // Performance data
  const performanceData = [
    { month: 'Jan', score: 78, target: 85 },
    { month: 'Feb', score: 82, target: 85 },
    { month: 'Mar', score: 85, target: 85 },
    { month: 'Apr', score: 88, target: 85 },
  ];

  const skillsData = [
    { name: 'React', proficiency: 90 },
    { name: 'TypeScript', proficiency: 85 },
    { name: 'Communication', proficiency: 88 },
    { name: 'Leadership', proficiency: 75 },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Header with Profile */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold">Welcome, {currentEmployee.name}!</h1>
          <p className="text-muted-foreground mt-1">Your profile, projects, and performance overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Resume
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share Profile
          </Button>
        </div>
      </motion.div>

      {/* Profile Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <img
                src={currentEmployee.avatar}
                alt={currentEmployee.name}
                className="w-24 h-24 rounded-full border-4 border-primary/20"
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-semibold">{currentEmployee.name}</h2>
                  <Badge variant={currentEmployee.status === 'active' ? 'success' : 'destructive'}>
                    {currentEmployee.status}
                  </Badge>
                </div>
                <p className="text-lg text-muted-foreground">{currentEmployee.department}</p>
                <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {formatDate(currentEmployee.joinDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{currentEmployee.department}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-600">4.8</div>
                <p className="text-sm text-muted-foreground">Performance Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Projects', value: assignedProjects.length, icon: Briefcase, color: 'text-blue-600' },
          { label: 'Performance Score', value: '4.8/5', icon: Star, color: 'text-yellow-600' },
          { label: 'Certifications', value: mockCertifications.filter(c => c.status === 'valid').length, icon: Award, color: 'text-purple-600' },
          { label: 'Availability', value: '100%', icon: Clock, color: 'text-green-600' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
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
        {/* Performance Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
              <CardDescription>Your score vs target over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" name="Your Score" />
                  <Line type="monotone" dataKey="target" stroke="#10b981" name="Target" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Skills Proficiency */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Skills Proficiency</CardTitle>
              <CardDescription>Your top skills and expertise levels</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillsData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
                  <Tooltip />
                  <Bar dataKey="proficiency" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Current Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Your Projects</CardTitle>
            <CardDescription>{assignedProjects.length} active project assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assignedProjects.map((project) => (
                <div key={project.id} className="p-5 border border-border rounded-lg hover:shadow-md hover:border-primary/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-semibold text-lg">{project.name}</h4>
                        <Badge variant={project.status === 'active' ? 'success' : 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Team Size</p>
                      <p className="font-semibold">{project.currentTeamSize} members</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Match Score</p>
                      <p className="font-semibold text-green-600">{project.matchAccuracy}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Deadline</p>
                      <p className="font-semibold text-sm">{formatDate(project.deadline)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Manager</p>
                      <p className="font-semibold text-sm">{project.manager.name}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {project.requiredSkills.slice(0, 3).map((skill) => (
                      <Badge key={skill.id} variant="outline" className="text-xs">
                        {skill.name}
                      </Badge>
                    ))}
                    {project.requiredSkills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.requiredSkills.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Certifications & Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Certifications</CardTitle>
              <CardDescription>{mockCertifications.filter(c => c.status === 'valid').length} active certifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockCertifications.map((cert) => (
                  <div key={cert.id} className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <p className="font-semibold">{cert.name}</p>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge 
                            variant={cert.status === 'valid' ? 'success' : cert.status === 'expiring' ? 'secondary' : 'destructive'}
                            className="text-xs"
                          >
                            {cert.status}
                          </Badge>
                          {cert.expiryDate && (
                            <span className="text-xs text-muted-foreground">
                              Expires: {formatDate(cert.expiryDate)}
                            </span>
                          )}
                        </div>
                      </div>
                      {cert.credentialUrl && (
                        <Button variant="ghost" size="sm">
                          <FileText className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Skills */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Skills</CardTitle>
              <CardDescription>Your key expertise areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockSkills.slice(0, 8).map((skill) => {
                  const proficiency = Math.floor(Math.random() * 40) + 60; // Random 60-100
                  return (
                    <div key={skill.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">{skill.name}</p>
                        <span className="text-xs font-semibold text-primary">{proficiency}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-1.5">
                        <div 
                          className="bg-primary rounded-full h-1.5 transition-all" 
                          style={{ width: `${proficiency}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Feedback */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                <div>
                  <CardTitle>Recent Feedback</CardTitle>
                  <CardDescription>Feedback from managers and colleagues</CardDescription>
                </div>
              </div>
              <Button variant="outline" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockFeedback.slice(0, 3).map((feedback) => (
                <div key={feedback.id} className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-sm">{feedback.title}</p>
                      <p className="text-xs text-muted-foreground">From feedback on "{feedback.projectId || 'General'}"</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{feedback.content}</p>
                  <div className="flex gap-2 flex-wrap">
                    {feedback.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
