import { motion } from 'framer-motion';
import { useState } from 'react';
import { Download, Edit, Share2, MessageSquare, Award, Briefcase, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { mockEmployees, mockProjects, mockSkills, mockFeedback, mockCertifications } from '../../data/mockData';
import { formatDate } from '../../utils';

export function EmployeeProfilePage() {
  const employee = mockEmployees[0];
  const assignedProjects = mockProjects.filter(p => p.team.some(t => t.id === employee.id));
  const employeeFeedback = mockFeedback.filter(f => f.toUserId === employee.id);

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
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your professional profile</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download CV
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </motion.div>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-8">
            <div className="flex items-center gap-8 mb-6">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-32 h-32 rounded-full border-4 border-primary/20"
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold">{employee.name}</h2>
                  <Badge variant="success">{employee.status}</Badge>
                </div>
                <p className="text-xl text-muted-foreground mb-4">{employee.department}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <p className="font-medium">{employee.email}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Member Since:</span>
                    <p className="font-medium">{formatDate(employee.joinDate)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Department:</span>
                    <p className="font-medium">{employee.department}</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-green-600 mb-1">4.8</div>
                <p className="text-sm text-muted-foreground">Overall Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Projects', value: assignedProjects.length, icon: Briefcase, color: 'text-blue-600' },
          { label: 'Skills', value: mockSkills.length, icon: Award, color: 'text-purple-600' },
          { label: 'Certifications', value: mockCertifications.filter(c => c.status === 'valid').length, icon: Star, color: 'text-yellow-600' },
          { label: 'Feedback', value: employeeFeedback.length, icon: MessageSquare, color: 'text-green-600' },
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

      {/* Skills & Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Skills */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Skills</CardTitle>
              <CardDescription>Your key expertise</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockSkills.slice(0, 6).map((skill) => {
                  const proficiency = Math.floor(Math.random() * 30) + 70;
                  return (
                    <div key={skill.id} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">{skill.name}</p>
                        <span className="text-xs font-semibold">{proficiency}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-primary rounded-full h-2 transition-all" 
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

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Certifications</CardTitle>
              <CardDescription>{mockCertifications.filter(c => c.status === 'valid').length} active</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockCertifications.map((cert) => (
                  <div key={cert.id} className="p-3 border border-border rounded-lg">
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{cert.name}</p>
                        <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                        {cert.expiryDate && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Expires: {formatDate(cert.expiryDate)}
                          </p>
                        )}
                      </div>
                      <Badge 
                        variant={cert.status === 'valid' ? 'success' : cert.status === 'expiring' ? 'secondary' : 'destructive'}
                        className="text-xs flex-shrink-0"
                      >
                        {cert.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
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
            <CardTitle>Current Projects</CardTitle>
            <CardDescription>{assignedProjects.length} active assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assignedProjects.map((project) => (
                <div key={project.id} className="p-4 border border-border rounded-lg hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{project.name}</h4>
                    <Badge variant={project.status === 'active' ? 'success' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Manager: {project.manager.name}</span>
                    <span className="text-muted-foreground">Deadline: {formatDate(project.deadline)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Feedback */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <CardDescription>{employeeFeedback.length} feedback items</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employeeFeedback.map((feedback) => (
                <div key={feedback.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-sm">{feedback.title}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(feedback.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{feedback.content}</p>
                  <div className="flex flex-wrap gap-1">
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
