import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Filter, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { mockSkills } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function EmployeeSkillsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  const categories = ['technical', 'soft', 'domain'] as const;
  
  // Simulate employee's skills with proficiency
  const employeeSkills = mockSkills.map(skill => ({
    ...skill,
    proficiency: Math.floor(Math.random() * 40) + 60,
    endorsements: Math.floor(Math.random() * 50),
    yearsOfExperience: Math.floor(Math.random() * 8) + 1,
  }));

  const filteredSkills = employeeSkills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || skill.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const skillsByCategory = categories.map(cat => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: employeeSkills.filter(s => s.category === cat).length,
    avg: Math.round(employeeSkills.filter(s => s.category === cat).reduce((a, b) => a + b.proficiency, 0) / employeeSkills.filter(s => s.category === cat).length)
  }));

  const categoryColor: Record<string, string> = {
    technical: 'text-blue-600',
    soft: 'text-green-600',
    domain: 'text-purple-600',
  };

  const categoryBgColor: Record<string, string> = {
    technical: 'bg-blue-50 dark:bg-blue-900/20',
    soft: 'bg-green-50 dark:bg-green-900/20',
    domain: 'bg-purple-50 dark:bg-purple-900/20',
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
          <h1 className="text-3xl font-bold">My Skills</h1>
          <p className="text-muted-foreground mt-1">Manage and showcase your professional skills</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Skill
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Skills', value: employeeSkills.length },
          { label: 'Avg Proficiency', value: Math.round(employeeSkills.reduce((a, b) => a + b.proficiency, 0) / employeeSkills.length) + '%' },
          { label: 'Total Endorsements', value: employeeSkills.reduce((a, b) => a + b.endorsements, 0) },
          { label: 'Years of Experience', value: Math.round(employeeSkills.reduce((a, b) => a + b.yearsOfExperience, 0) / employeeSkills.length) },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Proficiency by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillsByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>My Skills</CardTitle>
                <CardDescription>Showing {filteredSkills.length} of {employeeSkills.length} skills</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search skills..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`p-5 rounded-lg border border-border hover:shadow-md transition-all ${categoryBgColor[skill.category]}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold">{skill.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{skill.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Proficiency</p>
                      <div className="flex items-baseline gap-1">
                        <span className="font-semibold">{skill.proficiency}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-1.5 mt-1">
                        <div 
                          className="bg-blue-600 rounded-full h-1.5 transition-all" 
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Experience</p>
                      <p className="font-semibold">{skill.yearsOfExperience} years</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Endorsements</p>
                      <p className="font-semibold">{skill.endorsements}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Category</p>
                      <Badge className={`text-xs ${categoryColor[skill.category]}`}>
                        {skill.category}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Skill Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recommended Skills to Learn</CardTitle>
            <CardDescription>Based on trending projects and your current profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Cloud Architecture', category: 'technical', trending: true },
                { name: 'Data Science', category: 'technical', trending: true },
                { name: 'Strategic Planning', category: 'soft', trending: false },
              ].map((skill, index) => (
                <div key={index} className="p-4 border border-border rounded-lg hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-sm">{skill.name}</p>
                      <Badge variant="outline" className={`text-xs mt-1 ${categoryColor[skill.category]}`}>
                        {skill.category}
                      </Badge>
                    </div>
                    {skill.trending && (
                      <Badge className="bg-orange-100 text-orange-700">Trending</Badge>
                    )}
                  </div>
                  <Button size="sm" className="w-full mt-3">
                    <Award className="w-4 h-4 mr-2" />
                    Learn
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
