import { motion } from 'framer-motion';
import { Award, Plus, Search, Filter, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { useState } from 'react';

interface Certification {
  id: string;
  name: string;
  issuer: string;
  employees: number;
  issued: number;
  expiring: number;
  expiryDate: string;
  category: string;
}

const mockCertifications: Certification[] = [
  {
    id: '1',
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    employees: 5,
    issued: 5,
    expiring: 1,
    expiryDate: '2025-06-15',
    category: 'Cloud'
  },
  {
    id: '2',
    name: 'Google Cloud Professional',
    issuer: 'Google Cloud',
    employees: 3,
    issued: 3,
    expiring: 0,
    expiryDate: '2026-08-20',
    category: 'Cloud'
  },
  {
    id: '3',
    name: 'Kubernetes Administrator',
    issuer: 'Linux Foundation',
    employees: 4,
    issued: 4,
    expiring: 2,
    expiryDate: '2025-04-10',
    category: 'DevOps'
  },
  {
    id: '4',
    name: 'Python Professional Certification',
    issuer: 'Python Institute',
    employees: 6,
    issued: 6,
    expiring: 0,
    expiryDate: '2026-12-31',
    category: 'Programming'
  },
  {
    id: '5',
    name: 'Data Science Professional',
    issuer: 'Coursera',
    employees: 2,
    issued: 2,
    expiring: 1,
    expiryDate: '2025-05-22',
    category: 'Data Science'
  },
  {
    id: '6',
    name: 'Agile Certification',
    issuer: 'Scrum Alliance',
    employees: 8,
    issued: 8,
    expiring: 3,
    expiryDate: '2025-03-18',
    category: 'Management'
  }
];

export function AdminCertificationsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCertifications = mockCertifications.filter(cert =>
    cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.issuer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalEmployees = mockCertifications.reduce((sum, cert) => sum + cert.employees, 0);
  const totalCertifications = mockCertifications.reduce((sum, cert) => sum + cert.issued, 0);
  const expiringCount = mockCertifications.reduce((sum, cert) => sum + cert.expiring, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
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
          <h1 className="text-3xl font-bold">Certifications Management</h1>
          <p className="text-muted-foreground mt-1">Track and manage employee certifications and credentials</p>
        </div>
        <Button className="bg-primary text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Certification
        </Button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Certifications</p>
                  <p className="text-3xl font-bold mt-2">{mockCertifications.length}</p>
                </div>
                <Award className="w-10 h-10 text-blue-500 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Certified Employees</p>
                  <p className="text-3xl font-bold mt-2">{totalEmployees}</p>
                </div>
                <CheckCircle className="w-10 h-10 text-green-500 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Issued</p>
                  <p className="text-3xl font-bold mt-2">{totalCertifications}</p>
                </div>
                <Award className="w-10 h-10 text-purple-500 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Expiring Soon</p>
                  <p className="text-3xl font-bold mt-2">{expiringCount}</p>
                </div>
                <AlertCircle className="w-10 h-10 text-red-500 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-2"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search certifications..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </motion.div>

      {/* Certifications List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {filteredCertifications.map((cert) => (
          <motion.div key={cert.id} variants={itemVariants}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-blue-500" />
                      {cert.name}
                    </CardTitle>
                    <CardDescription>{cert.issuer}</CardDescription>
                  </div>
                  <Badge
                    variant={cert.expiring > 0 ? 'destructive' : 'default'}
                    className="ml-2"
                  >
                    {cert.expiring > 0 ? 'Expiring!' : 'Valid'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Category and Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Category</p>
                    <p className="text-sm font-semibold mt-1">{cert.category}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Employees Certified</p>
                    <p className="text-sm font-semibold mt-1">{cert.employees}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Total Issued</p>
                    <p className="text-sm font-semibold mt-1">{cert.issued}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Expiry Date</p>
                    <p className="text-sm font-semibold mt-1">{new Date(cert.expiryDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Expiring Status */}
                {cert.expiring > 0 && (
                  <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded p-3 flex gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-600">{cert.expiring} certification{cert.expiring > 1 ? 's' : ''} expiring soon</p>
                      <p className="text-xs text-red-500 mt-0.5">Renewal required before {new Date(cert.expiryDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Certification Categories Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">By Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Cloud', 'DevOps', 'Programming', 'Data Science', 'Management'].map((category) => {
                const count = mockCertifications.filter(c => c.category === category).length;
                return (
                  <div key={category} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{category}</span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Renewal Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Expiring this month</span>
                <Badge variant="destructive">2</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Expiring next month</span>
                <Badge variant="outline">1</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Expiring in 3 months</span>
                <Badge variant="outline">2</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Valid for 6+ months</span>
                <Badge variant="secondary">7</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockCertifications.sort((a, b) => b.employees - a.employees).slice(0, 4).map((cert) => (
                <div key={cert.id} className="flex items-center justify-between">
                  <span className="text-sm font-medium truncate">{cert.name.substring(0, 20)}...</span>
                  <span className="text-sm font-bold text-blue-600">{cert.employees}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
