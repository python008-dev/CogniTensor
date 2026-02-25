/**
 * Utility functions for CogniTensor application
 */

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercentage(value: number, decimals: number = 0): string {
  return `${value.toFixed(decimals)}%`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
}

export function getStatusColor(
  status: string
): 'success' | 'warning' | 'destructive' | 'secondary' {
  const statusMap: Record<string, 'success' | 'warning' | 'destructive' | 'secondary'> = {
    active: 'success',
    completed: 'success',
    'on-hold': 'warning',
    planning: 'secondary',
    inactive: 'destructive',
    expired: 'destructive',
    expiring: 'warning',
    valid: 'success',
  };
  return statusMap[status] || 'secondary';
}

export function getStatusBgColor(status: string): string {
  const statusMap: Record<string, string> = {
    active: 'bg-green-100 dark:bg-green-900/20',
    completed: 'bg-blue-100 dark:bg-blue-900/20',
    'on-hold': 'bg-yellow-100 dark:bg-yellow-900/20',
    planning: 'bg-purple-100 dark:bg-purple-900/20',
    inactive: 'bg-red-100 dark:bg-red-900/20',
    expired: 'bg-red-100 dark:bg-red-900/20',
    expiring: 'bg-yellow-100 dark:bg-yellow-900/20',
    valid: 'bg-green-100 dark:bg-green-900/20',
  };
  return statusMap[status] || 'bg-gray-100 dark:bg-gray-900/20';
}

export function getStatusTextColor(status: string): string {
  const statusMap: Record<string, string> = {
    active: 'text-green-700 dark:text-green-200',
    completed: 'text-blue-700 dark:text-blue-200',
    'on-hold': 'text-yellow-700 dark:text-yellow-200',
    planning: 'text-purple-700 dark:text-purple-200',
    inactive: 'text-red-700 dark:text-red-200',
    expired: 'text-red-700 dark:text-red-200',
    expiring: 'text-yellow-700 dark:text-yellow-200',
    valid: 'text-green-700 dark:text-green-200',
  };
  return statusMap[status] || 'text-gray-700 dark:text-gray-200';
}

export function getCategoryColor(category: string): string {
  const categoryMap: Record<string, string> = {
    technical: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-200',
    soft: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-200',
    domain: 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-200',
    project: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-200',
    skill: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-200',
    certification: 'bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-200',
    feedback: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-200',
    system: 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-200',
  };
  return categoryMap[category] || categoryMap.skill;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function daysUntilExpiry(expiryDate: string): number {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getMatchQuality(percentage: number): 'excellent' | 'good' | 'fair' | 'poor' {
  if (percentage >= 90) return 'excellent';
  if (percentage >= 75) return 'good';
  if (percentage >= 60) return 'fair';
  return 'poor';
}

export function getMatchQualityColor(percentage: number): string {
  const quality = getMatchQuality(percentage);
  const colorMap = {
    excellent: 'text-green-600 dark:text-green-400',
    good: 'text-blue-600 dark:text-blue-400',
    fair: 'text-yellow-600 dark:text-yellow-400',
    poor: 'text-red-600 dark:text-red-400',
  };
  return colorMap[quality];
}

export function formatProjectDuration(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const months = Math.floor(diffDays / 30);
  const days = diffDays % 30;

  if (months === 0) return `${days} days`;
  if (days === 0) return `${months} months`;
  return `${months}m ${days}d`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function calculateSkillEndorsementScore(
  endorsements: number,
  rating: number
): number {
  return Math.round(endorsements * rating);
}

export function getCommonSkills(skills1: string[], skills2: string[]): string[] {
  return skills1.filter((skill) => skills2.includes(skill));
}

export function getMissingSkills(availableSkills: string[], requiredSkills: string[]): string[] {
  return requiredSkills.filter((skill) => !availableSkills.includes(skill));
}
