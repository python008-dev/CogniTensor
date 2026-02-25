# Integration Guide: Using Firebase in Your Pages

This guide shows how to integrate Firebase into your existing pages and components.

## 📝 Pages to Update

Your CogniTensor project has these auth-related pages that should use Firebase:

1. `src/pages/Auth/Login.tsx`
2. `src/pages/Auth/Register.tsx`
3. `src/pages/Auth/ForgotPassword.tsx`
4. `src/pages/Auth/RoleSelector.tsx`
5. `src/pages/Admin/Dashboard.tsx`
6. `src/pages/Manager/Dashboard.tsx`
7. `src/pages/Employee/Dashboard.tsx`

## 🔐 Update Login Page

### Before (Using Mock Data)
```typescript
// Old implementation with mock data
function LoginPage() {
  const { setUser } = useAuthStore();
  
  const handleLogin = (email: string, password: string) => {
    const mockUser = mockCurrentUser;
    setUser(mockUser);
    navigate('/admin');
  };
}
```

### After (Using Firebase)
```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { loginWithFirebase, isLoading, error, clearError } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await loginWithFirebase(email, password);
      // Navigate based on user role
      const user = useAuthStore.getState().user;
      if (user?.role === 'admin') {
        navigate('/admin');
      } else if (user?.role === 'manager') {
        navigate('/manager');
      } else {
        navigate('/employee');
      }
    } catch (err) {
      // Error is handled in the store
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <h1>Login to CogniTensor</h1>
        
        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            disabled={isLoading}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>

        <p className="text-center mt-4">
          Don't have an account?{' '}
          <a href="/register" className="text-blue-500">
            Register here
          </a>
        </p>

        <p className="text-center mt-2">
          <a href="/forgot-password" className="text-blue-500 text-sm">
            Forgot password?
          </a>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
```

## 📝 Update Register Page

### Before (Using Mock Data)
```typescript
// Old implementation
function RegisterPage() {
  const { setUser } = useAuthStore();
  
  const handleRegister = (formData) => {
    const newUser = createMockUser(formData);
    setUser(newUser);
    navigate('/role-selector');
  };
}
```

### After (Using Firebase)
```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    role: 'employee',
  });

  const navigate = useNavigate();
  const { registerWithFirebase, isLoading, error, clearError } = useAuthStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      // Use store's setError
      useAuthStore.getState().setError('Passwords do not match');
      return;
    }

    // Validate password strength
    if (formData.password.length < 8) {
      useAuthStore.getState().setError('Password must be at least 8 characters');
      return;
    }

    try {
      await registerWithFirebase(
        formData.email,
        formData.password,
        formData.name,
        formData.role as any,
        formData.department
      );

      // Redirect to appropriate dashboard
      const user = useAuthStore.getState().user;
      if (user?.role === 'admin') {
        navigate('/admin');
      } else if (user?.role === 'manager') {
        navigate('/manager');
      } else {
        navigate('/employee');
      }
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit}>
        <h1>Create CogniTensor Account</h1>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <Input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <Input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <Input
            id="department"
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g., Engineering, Sales"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <Input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="At least 8 characters"
            disabled={isLoading}
            required
          />
          <small>Must be at least 8 characters</small>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <Input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? 'Creating Account...' : 'Register'}
        </Button>

        <p className="text-center mt-4">
          Already have an account?{' '}
          <a href="/login" className="text-blue-500">
            Login here
          </a>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
```

## 🔐 Update Forgot Password Page

### After (Using Firebase)
```typescript
import { useState } from 'react';
import { sendResetEmail } from '../services/authService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await sendResetEmail(email);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="forgot-password-container">
        <div className="success-message">
          <h2>Check Your Email</h2>
          <p>
            We've sent a password reset link to <strong>{email}</strong>
          </p>
          <p>Click the link in the email to reset your password.</p>
          <a href="/login" className="text-blue-500">
            Back to login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="forgot-password-container">
      <form onSubmit={handleSubmit}>
        <h1>Reset Your Password</h1>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <p className="mb-4">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            disabled={loading}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </Button>

        <p className="text-center mt-4">
          <a href="/login" className="text-blue-500">
            Back to login
          </a>
        </p>
      </form>
    </div>
  );
}

export default ForgotPasswordPage;
```

## 📊 Update Dashboard Pages

### Admin Dashboard
```typescript
import { useAuthStore } from '../store';
import { ProtectedRoute } from '../components/firebase/ProtectedRoute';
import { useEffect, useState } from 'react';
import { getAllProjects, getUsersByRole } from '../services/databaseService';

export function AdminDashboard() {
  const { user, logout } = useAuthStore();
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, usersData] = await Promise.all([
          getAllProjects(),
          getUsersByRole('employee'),
        ]);
        setProjects(projectsData);
        setUsers(usersData);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="admin-dashboard">
      <header>
        <h1>Admin Dashboard</h1>
        <div>
          <p>Welcome, {user?.name}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        <section>
          <h2>Projects ({projects.length})</h2>
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span className="status">{project.status}</span>
            </div>
          ))}
        </section>

        <section>
          <h2>Employees ({users.length})</h2>
          {users.map(user => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p>{user.department}</p>
              <span>{user.status}</span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
```

### Manager Dashboard
```typescript
import { useAuthStore } from '../store';
import { useEffect, useState } from 'react';
import { getProjectsByManager } from '../services/databaseService';

export function ManagerDashboard() {
  const { user, logout } = useAuthStore();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchProjects = async () => {
      try {
        const data = await getProjectsByManager(user.id);
        setProjects(data);
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [user]);

  const handleLogout = async () => {
    await logout();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="manager-dashboard">
      <header>
        <h1>Manager Dashboard</h1>
        <div>
          <p>Welcome, {user?.name}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        <section>
          <h2>My Projects</h2>
          {projects.length === 0 ? (
            <p>No projects yet</p>
          ) : (
            projects.map(project => (
              <div key={project.id} className="project-card">
                <h3>{project.name}</h3>
                <p>Team Size: {project.currentTeamSize}/{project.requiredTeamSize}</p>
                <p>Status: {project.status}</p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default ManagerDashboard;
```

### Employee Dashboard
```typescript
import { useAuthStore } from '../store';
import { useEffect, useState } from 'react';
import { getMatchResultsByEmployee } from '../services/databaseService';

export function EmployeeDashboard() {
  const { user, logout } = useAuthStore();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchMatches = async () => {
      try {
        const data = await getMatchResultsByEmployee(user.id);
        setMatches(data);
      } catch (err) {
        console.error('Failed to fetch matches:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [user]);

  const handleLogout = async () => {
    await logout();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="employee-dashboard">
      <header>
        <h1>Employee Dashboard</h1>
        <div>
          <p>Welcome, {user?.name}</p>
          <p>Department: {user?.department}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        <section>
          <h2>Project Matches</h2>
          {matches.length === 0 ? (
            <p>No matches yet</p>
          ) : (
            matches.map(match => (
              <div key={match.id} className="match-card">
                <h3>{match.employee?.name}</h3>
                <p>Match Score: {(match.matchScore * 100).toFixed(1)}%</p>
                <div>
                  <h4>Matched Skills:</h4>
                  <ul>
                    {match.matchedSkills?.map(skill => (
                      <li key={skill.id}>{skill.name}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default EmployeeDashboard;
```

## 🔐 Update Routes with Protection

### In your routes file (src/routes/index.tsx)
```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/firebase/ProtectedRoute';
import LoginPage from '../pages/Auth/Login';
import RegisterPage from '../pages/Auth/Register';
import ForgotPasswordPage from '../pages/Auth/ForgotPassword';
import AdminDashboard from '../pages/Admin/Dashboard';
import ManagerDashboard from '../pages/Manager/Dashboard';
import EmployeeDashboard from '../pages/Employee/Dashboard';
import NotFoundPage from '../pages/NotFound';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Protected Admin Route */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected Manager Route */}
        <Route
          path="/manager/*"
          element={
            <ProtectedRoute requiredRole="manager">
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected Employee Route */}
        <Route
          path="/employee/*"
          element={
            <ProtectedRoute requiredRole="employee">
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        {/* Default redirect and 404 */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## 🧪 Testing the Integration

### 1. Register a New User
1. Navigate to `http://localhost:5173/register`
2. Fill in the form:
   - Name: "John Developer"
   - Email: "john@example.com"
   - Department: "Engineering"
   - Password: "SecurePass123"
   - Role: "employee"
3. Click Register

### 2. Check Firebase Console
1. Go to Firebase Console
2. Click Firestore Database
3. Check the `users` collection
4. You should see your new user document

### 3. Login Test
1. Navigate to `http://localhost:5173/login`
2. Enter email: "john@example.com"
3. Enter password: "SecurePass123"
4. Should redirect to `/employee` dashboard

### 4. Test Protected Routes
1. Logout
2. Try to access `http://localhost:5173/admin`
3. Should redirect to `/login`

## 📋 Checklist for Implementation

- [ ] Update `src/pages/Auth/Login.tsx` with Firebase auth
- [ ] Update `src/pages/Auth/Register.tsx` with Firebase auth
- [ ] Update `src/pages/Auth/ForgotPassword.tsx` with Firebase auth
- [ ] Update `src/pages/Admin/Dashboard.tsx` to fetch real data
- [ ] Update `src/pages/Manager/Dashboard.tsx` to fetch real data
- [ ] Update `src/pages/Employee/Dashboard.tsx` to fetch real data
- [ ] Update routes to use `ProtectedRoute` component
- [ ] Test registration and creation of users
- [ ] Test login and logout flows
- [ ] Test role-based access restrictions
- [ ] Verify data appears in Firestore
- [ ] Test error handling and display

---

**Continue with the FIREBASE_QUICK_START.md for more code examples and patterns!**
