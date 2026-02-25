import { motion } from 'framer-motion';
import { useState } from 'react';
import { Star, MessageSquare, Download, Filter, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { mockFeedback, mockProjects } from '../../data/mockData';
import { formatDate } from '../../utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function EmployeeFeedbackPage() {
  const [filterProject, setFilterProject] = useState<string | null>(null);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  const employeeFeedback = mockFeedback.filter(f => f.toUserId === 'emp-1');
  
  const filteredFeedback = filterProject 
    ? employeeFeedback.filter(f => f.projectId === filterProject)
    : employeeFeedback;

  const ratingDistribution = [
    { rating: '5 ⭐', count: employeeFeedback.filter(f => f.rating === 5).length },
    { rating: '4 ⭐', count: employeeFeedback.filter(f => f.rating === 4).length },
    { rating: '3 ⭐', count: employeeFeedback.filter(f => f.rating === 3).length },
    { rating: '2 ⭐', count: employeeFeedback.filter(f => f.rating === 2).length },
    { rating: '1 ⭐', count: employeeFeedback.filter(f => f.rating === 1).length },
  ];

  const avgRating = (employeeFeedback.reduce((a, b) => a + b.rating, 0) / employeeFeedback.length).toFixed(1);

  const skillMentions = {} as Record<string, number>;
  employeeFeedback.forEach(fb => {
    fb.skills.forEach(skill => {
      skillMentions[skill] = (skillMentions[skill] || 0) + 1;
    });
  });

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
          <h1 className="text-3xl font-bold">My Feedback</h1>
          <p className="text-muted-foreground mt-1">View feedback from managers and colleagues</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button size="sm" onClick={() => setShowFeedbackForm(true)}>
            <Send className="w-4 h-4 mr-2" />
            Request Feedback
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Feedback', value: employeeFeedback.length },
          { label: 'Average Rating', value: `${avgRating}/5` },
          { label: 'Positive', value: employeeFeedback.filter(f => f.rating >= 4).length },
          { label: 'This Month', value: employeeFeedback.length },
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

      {/* Rating Distribution & Top Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Rating Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ratingDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="rating" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#fbbf24" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Skills Mentioned */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Skills Mentioned</CardTitle>
              <CardDescription>Most frequently praised skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(skillMentions)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 6)
                  .map(([skill, count]) => (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="font-medium text-sm">{skill}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-40 bg-secondary rounded-full h-2">
                          <div 
                            className="bg-green-600 rounded-full h-2 transition-all" 
                            style={{ width: `${(count / Math.max(...Object.values(skillMentions))) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-muted-foreground w-6 text-right">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Feedback List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Feedback From Managers</CardTitle>
                <CardDescription>Showing {filteredFeedback.length} feedback items</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {filteredFeedback.map((feedback) => (
                <motion.div
                  key={feedback.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-5 border border-border rounded-lg hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{feedback.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {feedback.projectId ? mockProjects.find(p => p.id === feedback.projectId)?.name : 'General'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{formatDate(feedback.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < feedback.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {feedback.content}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {feedback.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Feedback Request Form */}
      {showFeedbackForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Request Feedback</CardTitle>
              <CardDescription>Ask for feedback from your manager or colleagues</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select Person</label>
                <Input placeholder="Search by name..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Select Project (Optional)</label>
                <Input placeholder="Select project..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  placeholder="Share what you'd like feedback on..." 
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                  rows={4}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowFeedbackForm(false)}>Cancel</Button>
                <Button>Send Request</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
