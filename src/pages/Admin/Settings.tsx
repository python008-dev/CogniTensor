import { motion } from 'framer-motion';
import { Settings, Bell, Shield, Database, Users, Palette, Mail, Lock, CheckCircle, AlertCircle, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { useState } from 'react';

export function AdminSettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(true);
  const [dataBackup, setDataBackup] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [maxProjects, setMaxProjects] = useState('100');
  const [sessionTimeout, setSessionTimeout] = useState('30');

  const handleSaveSettings = () => {
    // Save settings logic
    console.log('Settings saved');
  };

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
      >
        <h1 className="text-3xl font-bold">System Settings</h1>
        <p className="text-muted-foreground mt-1">Manage system configuration, notifications, and preferences</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Notification Settings */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-500" />
                <div>
                  <CardTitle>Notification Settings</CardTitle>
                  <CardDescription>Configure how you receive notifications</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Email Notifications */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive alerts via email</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300 cursor-pointer"
                />
              </div>

              {/* Push Notifications */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Browser push notifications</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={pushNotifications}
                  onChange={(e) => setPushNotifications(e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300 cursor-pointer"
                />
              </div>

              {/* Weekly Reports */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Weekly Reports</p>
                    <p className="text-sm text-muted-foreground">Receive weekly summary reports</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={weeklyReports}
                  onChange={(e) => setWeeklyReports(e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300 cursor-pointer"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Security Settings */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-500" />
                <div>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage security and access controls</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Two-Factor Authentication */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <div className="flex items-center gap-3">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Require 2FA for admin access</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={twoFactorAuth}
                  onChange={(e) => setTwoFactorAuth(e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300 cursor-pointer"
                />
              </div>

              {/* Session Timeout */}
              <div className="p-3 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-medium">Session Timeout (minutes)</label>
                  <span className="text-sm text-muted-foreground">{sessionTimeout} min</span>
                </div>
                <Input
                  type="number"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  min="5"
                  max="120"
                  className="w-full"
                />
              </div>

              {/* Password Policy */}
              <div className="p-3 rounded-lg border border-border bg-blue-50 dark:bg-blue-950">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-900 dark:text-blue-100">Password Policy Active</p>
                    <p className="text-blue-700 dark:text-blue-200 mt-1">Minimum 12 characters, uppercase, numbers, and special characters required</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Data Management */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-500" />
                <div>
                  <CardTitle>Data Management</CardTitle>
                  <CardDescription>Manage data storage and backups</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Automatic Backups */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors">
                <div className="flex items-center gap-3">
                  <Database className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Automatic Backups</p>
                    <p className="text-sm text-muted-foreground">Daily automatic database backups</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={dataBackup}
                  onChange={(e) => setDataBackup(e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300 cursor-pointer"
                />
              </div>

              {/* Storage Usage */}
              <div className="p-3 rounded-lg border border-border">
                <p className="font-medium mb-3">Storage Usage</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Used Space</span>
                    <span className="font-medium">42.5 GB / 500 GB</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '8.5%' }}></div>
                  </div>
                </div>
              </div>

              {/* Last Backup */}
              <div className="p-3 rounded-lg border border-border bg-green-50 dark:bg-green-950">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-green-900 dark:text-green-100">Last Backup</p>
                    <p className="text-green-700 dark:text-green-200 mt-0.5">Today at 2:30 AM - 15 GB backed up</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* User Management */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-500" />
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Configure user-related settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Max Projects Per User */}
              <div className="p-3 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-medium">Max Projects Per Manager</label>
                  <span className="text-sm text-muted-foreground">{maxProjects}</span>
                </div>
                <Input
                  type="number"
                  value={maxProjects}
                  onChange={(e) => setMaxProjects(e.target.value)}
                  min="10"
                  max="500"
                  className="w-full"
                />
              </div>

              {/* Active Users */}
              <div className="p-3 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Users</span>
                  <span className="text-lg font-bold text-blue-600">24</span>
                </div>
              </div>

              {/* Roles Summary */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-center">
                  <p className="text-xs text-muted-foreground">Admins</p>
                  <p className="text-lg font-bold text-blue-600 mt-1">3</p>
                </div>
                <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950 text-center">
                  <p className="text-xs text-muted-foreground">Managers</p>
                  <p className="text-lg font-bold text-purple-600 mt-1">5</p>
                </div>
                <div className="p-2 rounded-lg bg-green-50 dark:bg-green-950 text-center">
                  <p className="text-xs text-muted-foreground">Employees</p>
                  <p className="text-lg font-bold text-green-600 mt-1">16</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Display & Appearance */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-pink-500" />
                <div>
                  <CardTitle>Display & Appearance</CardTitle>
                  <CardDescription>Customize the interface appearance</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Theme Selection */}
              <div className="p-3 rounded-lg border border-border">
                <label className="font-medium text-sm mb-3 block">Theme</label>
                <div className="flex gap-3">
                  {['light', 'dark', 'auto'].map((t) => (
                    <label key={t} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="theme"
                        value={t}
                        checked={theme === t}
                        onChange={(e) => setTheme(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm capitalize">{t === 'auto' ? 'System' : t}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sidebar Behavior */}
              <div className="p-3 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Compact Sidebar</p>
                    <p className="text-sm text-muted-foreground">Show only icons</p>
                  </div>
                  <input type="checkbox" className="w-6 h-6 rounded border-gray-300 cursor-pointer" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* System Status */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">API Status</span>
                <span className="flex items-center gap-1 text-green-600">
                  <CheckCircle className="w-4 h-4" /> Operational
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Database</span>
                <span className="flex items-center gap-1 text-green-600">
                  <CheckCircle className="w-4 h-4" /> Connected
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last Sync</span>
                <span className="font-medium">5 minutes ago</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Uptime</span>
                <span className="font-medium">99.98%</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex gap-2 justify-end"
      >
        <Button variant="outline">Cancel</Button>
        <Button onClick={handleSaveSettings} className="bg-primary text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </motion.div>
    </div>
  );
}
