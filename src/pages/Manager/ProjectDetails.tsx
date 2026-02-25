import { motion } from 'framer-motion';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Edit, Download, Users, Target, DollarSign, Clock, Share2, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { mockProjects, mockMatchResults, mockFeedback } from '../../data/mockData';
import { formatDate } from '../../utils';

export function ManagerProjectDetailsPage() {
  const projectId = 'proj-1'; // This would come from URL params
  const project = mockProjects.find(p => p.id === projectId) || mockProjects[0];
  const projectMatches = mockMatchResults.filter(m => m.projectId === project.id);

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
          <h1 className="text-3xl font-bold">{project.name}</h1>
          <p className="text-muted-foreground mt-1">{project.description}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      </motion.div>

      {/* Project Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={project.status === 'active' ? 'success' : project.status === 'planning' ? 'secondary' : 'outline'}>
                    {project.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">Status</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold">{project.matchAccuracy}%</p>
                <p className="text-sm text-muted-foreground">Match Accuracy</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold">${(project.budget / 1000).toFixed(0)}K</p>
                <p className="text-sm text-muted-foreground">Budget</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold">{formatDate(project.deadline)}</p>
                <p className="text-sm text-muted-foreground">Deadline</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Team & Requirements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>{project.currentTeamSize} of {project.requiredTeamSize} assigned</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.team.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.department}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              ))}
              {project.currentTeamSize < project.requiredTeamSize && (
                <Button className="w-full mt-4">
                  Add {project.requiredTeamSize - project.currentTeamSize} More Members
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Required Skills */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
              <CardDescription>{project.requiredSkills.length} skills needed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {project.requiredSkills.map((skill) => (
                <div key={skill.id} className="p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-sm">{skill.name}</p>
                    <Badge variant="outline" className="text-xs capitalize">
                      {skill.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{skill.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Matched Candidates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Matched Candidates</CardTitle>
            <CardDescription>Top matches based on skill alignment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projectMatches.slice(0, 5).map((match) => (
                <div key={match.employeeId} className="p-4 border border-border rounded-lg hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={match.employee.avatar}
                        alt={match.employee.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <p className="font-semibold">{match.employee.name}</p>
                        <p className="text-sm text-muted-foreground">{match.employee.department}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">{match.matchPercentage}%</p>
                      <p className="text-xs text-muted-foreground">match score</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Matched Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {match.matchedSkills.slice(0, 2).map((skill) => (
                          <Badge key={skill.id} variant="success" className="text-xs">
                            ✓ {skill.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Missing Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {match.missingSkills.slice(0, 2).map((skill) => (
                          <Badge key={skill.id} variant="secondary" className="text-xs">
                            {skill.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="default">Assign</Button>
                    <Button size="sm" variant="outline">View Profile</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Project Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { date: project.startDate, event: 'Project Start', status: 'completed' },
                { date: new Date().toISOString(), event: 'Current Phase', status: 'in-progress' },
                { date: project.deadline, event: 'Project Deadline', status: 'upcoming' },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full ${
                      item.status === 'completed' ? 'bg-green-600' : item.status === 'in-progress' ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                    {index < 2 && <div className="w-0.5 h-12 bg-border mt-2" />}
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-sm">{item.event}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(item.date)}</p>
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
