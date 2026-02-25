# Firebase Quick Start Guide

This guide provides quick examples of how to use Firebase in your CogniTensor application.

## Installation

Firebase has already been installed. To verify:

```bash
npm list firebase
```

## Basic Setup

The Firebase configuration is already set up in `src/config/firebase.ts`. The `FirebaseProvider` component automatically initializes Firebase when your app starts.

## Quick Examples

### 1. Register a New User

```typescript
import { useAuthStore } from '../store';

function RegisterForm() {
  const { registerWithFirebase, isLoading, error } = useAuthStore();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registerWithFirebase(
        'newemail@example.com',
        'password123',
        'John Doe',
        'employee',
        'Engineering'
      );
      // User will be automatically logged in
      // Redirect will happen automatically
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      {error && <p className="error">{error}</p>}
      <input type="text" placeholder="Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <select>
        <option value="employee">Employee</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>
      <input type="text" placeholder="Department" />
      <button disabled={isLoading}>
        {isLoading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}
```

### 2. Login User

```typescript
import { useAuthStore } from '../store';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const { loginWithFirebase, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginWithFirebase(
        'user@example.com',
        'password123'
      );
      navigate('/dashboard');
    } catch (err) {
      // Error is already stored in the store
    }
  };

  return (
    <form onSubmit={handleLogin}>
      {error && <p className="error">{error}</p>}
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### 3. Logout User

```typescript
import { useAuthStore } from '../store';

function LogoutButton() {
  const { logout, isLoading } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    // User will be redirected to login
  };

  return (
    <button onClick={handleLogout} disabled={isLoading}>
      {isLoading ? 'Logging out...' : 'Logout'}
    </button>
  );
}
```

### 4. Get Current User

```typescript
import { useAuthStore } from '../store';

function UserProfile() {
  const { user } = useAuthStore();

  if (!user) return <div>No user logged in</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Department: {user.department}</p>
    </div>
  );
}
```

### 5. Create a Project

```typescript
import { createProject } from '../services/databaseService';
import { useAuthStore } from '../store';

async function createNewProject() {
  const { user } = useAuthStore.getState();

  if (!user) return;

  try {
    const projectId = await createProject({
      name: 'Mobile App Redesign',
      description: 'Redesign of mobile application UI/UX',
      status: 'planning',
      startDate: '2024-03-01',
      deadline: '2024-06-01',
      requiredTeamSize: 5,
      currentTeamSize: 0,
      budget: 50000,
      matchAccuracy: 0,
      requiredSkills: [],
      manager: user,
      team: [],
    });
    
    console.log('Project created with ID:', projectId);
  } catch (err) {
    console.error('Failed to create project:', err);
  }
}
```

### 6. Fetch All Projects

```typescript
import { getAllProjects } from '../services/databaseService';
import { useEffect, useState } from 'react';

function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getAllProjects();
        setProjects(data);
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <div>Loading projects...</div>;

  return (
    <div>
      {projects.map(project => (
        <div key={project.id}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p>Status: {project.status}</p>
        </div>
      ))}
    </div>
  );
}
```

### 7. Update User Profile

```typescript
import { updateUserProfile } from '../services/authService';
import { useAuthStore } from '../store';

async function updateProfile() {
  const { user, setUser } = useAuthStore.getState();

  if (!user) return;

  try {
    await updateUserProfile(user.id, {
      department: 'Sales & Marketing',
      status: 'active'
    });

    // Update local store
    setUser({ ...user, department: 'Sales & Marketing' });
  } catch (err) {
    console.error('Failed to update profile:', err);
  }
}
```

### 8. Using Protected Routes

```typescript
import { ProtectedRoute } from '../components/firebase/ProtectedRoute';
import AdminDashboard from '../pages/Admin/Dashboard';
import EmployeeDashboard from '../pages/Employee/Dashboard';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Admin only */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Manager only */}
      <Route
        path="/manager"
        element={
          <ProtectedRoute requiredRole="manager">
            <ManagerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Any authenticated user */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute>
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
```

### 9. Using Firebase Hooks

```typescript
import { useAuth, useFirestoreDocument, useFirestoreCollection } from '../hooks';

function MyComponent() {
  // Get current user
  const { user, loading, error } = useAuth();

  // Get a specific project
  const { data: project, loading: projectLoading } = 
    useFirestoreDocument('projects', 'projectId123');

  if (loading || projectLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      {project && <p>Working on: {project.name}</p>}
    </div>
  );
}
```

### 10. Reset Password

```typescript
import { sendResetEmail } from '../services/authService';
import { useState } from 'react';

function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await sendResetEmail(email);
      setSent(true);
    } catch (err) {
      console.error('Failed to send reset email:', err);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return <p>Check your email for password reset instructions!</p>;
  }

  return (
    <form onSubmit={handleReset}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
      />
      <button disabled={loading}>
        {loading ? 'Sending...' : 'Reset Password'}
      </button>
    </form>
  );
}
```

## Common Patterns

### Authentication Guard
```typescript
function WithAuthGuard({ children }) {
  const { user, loading } = useAuthStore();

  if (loading) return <div>Checking authentication...</div>;
  if (!user) return <Navigate to="/login" />;

  return children;
}
```

### Role-Based Access
```typescript
function WithRole({ children, role }) {
  const { user } = useAuthStore();

  if (user?.role !== role) {
    return <Navigate to="/not-found" />;
  }

  return children;
}
```

### Loading & Error Handling
```typescript
function LoadingWrapper({ loading, error, children }) {
  if (loading) return <div className="loader">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  return children;
}
```

## Tips & Best Practices

1. **Always wrap async operations in try-catch blocks**
   ```typescript
   try {
     await someAsyncOperation();
   } catch (err) {
     console.error('Operation failed:', err);
   }
   ```

2. **Use the Zustand store for user state**
   - Don't duplicate auth state in multiple places
   - Use `useAuthStore` hook everywhere

3. **Handle loading and error states**
   - Show loading spinners during operations
   - Display error messages to users

4. **Unsubscribe from listeners**
   ```typescript
   useEffect(() => {
     const unsubscribe = onAuthChange((user) => {
       // Handle user change
     });
     return () => unsubscribe(); // Cleanup
   }, []);
   ```

5. **Validate data before saving**
   - Use TypeScript types to catch errors early
   - Validate user input before sending to Firebase

6. **Use indexes for complex queries**
   - Firestore will suggest indexes when needed
   - Create them in Firebase Console

7. **Set up proper security rules**
   - Refer to `FIREBASE_SETUP.md` for security rules
   - Never trust the client-side auth check alone

## Useful Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [Firebase Auth Guide](https://firebase.google.com/docs/auth)
- [React Firebase Hooks](https://react-firebase-hooks.com/)

## Troubleshooting

### Q: User not persisting after page refresh
A: Firefox or Safari may block localStorage. Check browser privacy settings. See FIREBASE_SETUP.md for solutions.

### Q: Getting "Permission denied" errors
A: Check your Firestore security rules in Firebase Console.

### Q: Collection doesn't exist error
A: Firestore auto-creates collections on first write. Or manually create in Firebase Console.

### Q: Auth changes not reflecting in UI
A: Make sure you're using the `useAuthStore` hook to subscribe to changes.

## Need Help?

Check these files for more information:
- [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) - Detailed setup guide
- [src/config/firebase.ts](./src/config/firebase.ts) - Firebase configuration
- [src/services/authService.ts](./src/services/authService.ts) - Auth functions
- [src/services/databaseService.ts](./src/services/databaseService.ts) - Database functions
