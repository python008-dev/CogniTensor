# Firebase Setup Guide for CogniTensor

This document outlines the Firebase integration and configuration for the CogniTensor project.

## Firebase Configuration

Your Firebase project has been successfully configured with the following credentials:

**Project ID:** cogni-tensor
**App ID:** 1:917152688791:web:a6802b65fad629951017d2
**API Key:** AIzaSyBxKRweaMGxPcmomaGbmdMitd6kSXxer9g

## Installed Firebase Features

The following Firebase services have been integrated:

### 1. **Authentication**
   - Email/Password authentication
   - Real-time auth state management
   - Password reset functionality
   - User profile management

### 2. **Firestore Database**
   - Real-time data synchronization
   - Collections for Users, Projects, Skills, and Match Results
   - Automated indexing for complex queries

### 3. **Realtime Database**
   - Available for real-time data streaming (if needed)
   - WebSocket connections for live updates

### 4. **Cloud Storage**
   - File upload and storage capabilities
   - Profile picture and document storage

## Project Structure

```
src/
├── config/
│   └── firebase.ts           # Firebase initialization and configuration
├── services/
│   ├── authService.ts         # Authentication functions
│   └── databaseService.ts     # Firestore database operations
├── hooks/
│   └── firebaseHooks.ts       # Custom React hooks for Firebase
├── components/
│   └── firebase/
│       ├── FirebaseProvider.tsx    # Provider wrapper for auth state
│       └── ProtectedRoute.tsx      # Protected route component
└── store/
    └── index.ts               # Updated Zustand store with Firebase integration
```

## Available Services

### Authentication Service (`authService.ts`)

#### `registerUser(email, password, name, role, department)`
Creates a new user account and stores user data in Firestore.

```typescript
const user = await registerUser('user@example.com', 'password123', 'John Doe', 'employee', 'Engineering');
```

#### `loginUser(email, password)`
Authenticates user and retrieves their data from Firestore.

```typescript
const user = await loginUser('user@example.com', 'password123');
```

#### `logoutUser()`
Signs out the current user.

```typescript
await logoutUser();
```

#### `sendResetEmail(email)`
Sends a password reset email to the provided email address.

```typescript
await sendResetEmail('user@example.com');
```

#### `getCurrentUser()`
Retrieves the current authenticated user's data.

```typescript
const user = await getCurrentUser();
```

#### `onAuthChange(callback)`
Sets up a listener for authentication state changes.

```typescript
const unsubscribe = onAuthChange((user) => {
  console.log('User changed:', user);
});
```

#### `getUserById(userId)`
Retrieves user data by their ID.

```typescript
const user = await getUserById('userId123');
```

#### `getUsersByRole(role)`
Retrieves all users with a specific role.

```typescript
const employees = await getUsersByRole('employee');
```

#### `updateUserProfile(userId, updates)`
Updates user profile information.

```typescript
await updateUserProfile('userId123', { department: 'Sales' });
```

### Database Service (`databaseService.ts`)

#### Project Operations
- `createProject(projectData)` - Create a new project
- `getAllProjects()` - Fetch all projects
- `getProjectById(projectId)` - Get a specific project
- `getProjectsByManager(managerId)` - Get projects for a manager
- `updateProject(projectId, updates)` - Update project details
- `deleteProject(projectId)` - Delete a project

#### Skill Operations
- `createSkill(skillData)` - Create a new skill
- `getAllSkills()` - Fetch all skills
- `getSkillsByCategory(category)` - Get skills by category

#### Match Result Operations
- `createMatchResult(matchData)` - Create a match result
- `getMatchResultsByProject(projectId)` - Get matches for a project
- `getMatchResultsByEmployee(employeeId)` - Get matches for an employee
- `updateMatchResult(matchId, updates)` - Update match result

## Custom Hooks

### `useAuth()`
Provides current user authentication state and loading status.

```typescript
const { user, loading, error } = useAuth();
```

### `useFirestoreDocument(collectionName, docId)`
Subscribes to real-time updates for a specific document.

```typescript
const { data, loading, error } = useFirestoreDocument('users', 'userId123');
```

### `useFirestoreCollection(collectionName, queryConstraints)`
Subscribes to real-time updates for a collection query.

```typescript
const { data, loading, error } = useFirestoreCollection('projects');
```

## Zustand Store Updates

The auth store has been enhanced with Firebase integration:

```typescript
const {
  user,
  isAuthenticated,
  isLoading,
  error,
  loginWithFirebase,
  registerWithFirebase,
  logout,
  setError,
  clearError
} = useAuthStore();

// Login with Firebase
await useAuthStore.getState().loginWithFirebase('email@example.com', 'password');

// Register with Firebase
await useAuthStore.getState().registerWithFirebase('email@example.com', 'password', 'Name', 'employee', 'Engineering');

// Logout
await useAuthStore.getState().logout();
```

## Firestore Database Schema

### Users Collection
```
users/
  {userId}/
    - id: string
    - email: string
    - name: string
    - role: 'admin' | 'manager' | 'employee'
    - department: string
    - joinDate: string
    - status: 'active' | 'inactive'
    - avatar?: string
```

### Projects Collection
```
projects/
  {projectId}/
    - id: string
    - name: string
    - description: string
    - status: 'planning' | 'active' | 'completed' | 'on-hold'
    - startDate: string
    - deadline: string
    - requiredTeamSize: number
    - currentTeamSize: number
    - budget: number
    - matchAccuracy: number
    - requiredSkills: Skill[]
    - manager: User
    - team: User[]
```

### Skills Collection
```
skills/
  {skillId}/
    - id: string
    - name: string
    - category: 'technical' | 'soft' | 'domain'
    - description: string
    - proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
```

### Match Results Collection
```
matchResults/
  {matchId}/
    - id: string
    - projectId: string
    - employeeId: string
    - employee: User
    - matchScore: number
    - matchedSkills: Skill[]
    - gap: string[]
    - status: string
```

## Usage Examples

### Example 1: Login Component

```typescript
import { useAuthStore } from '../store';

function LoginForm() {
  const { loginWithFirebase, isLoading, error } = useAuthStore();

  const handleSubmit = async (email: string, password: string) => {
    try {
      await loginWithFirebase(email, password);
      // Navigation will happen automatically
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const email = e.currentTarget.email.value;
      const password = e.currentTarget.password.value;
      handleSubmit(email, password);
    }}>
      {error && <div className="error">{error}</div>}
      <input type="email" name="email" />
      <input type="password" name="password" />
      <button disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### Example 2: Fetching Projects

```typescript
import { useEffect, useState } from 'react';
import { getAllProjects } from '../services/databaseService';

function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getAllProjects();
        setProjects(data);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {projects.map(project => (
        <div key={project.id}>{project.name}</div>
      ))}
    </div>
  );
}
```

### Example 3: Using Protected Routes

```typescript
import { ProtectedRoute } from '../components/firebase/ProtectedRoute';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}
```

## Firebase Security Rules

To ensure data security, you should configure the following security rules in the Firebase Console:

### Firestore Rules

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      allow read: if request.auth != null; // Authenticated users can read all user profiles
    }

    // Projects collection - managers can create/edit, employees can read
    match /projects/{projectId} {
      allow read: if request.auth != null;
      allow create, write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
    }

    // Skills collection - read-only for most users
    match /skills/{skillId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Match Results collection
    match /matchResults/{matchId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
    }
  }
}
```

### Authentication Rules

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /user-avatars/{userId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

## Environment Variables

If you need to expose Firebase config to environment variables:

Create a `.env.local` file:
```
VITE_FIREBASE_API_KEY=AIzaSyBxKRweaMGxPcmomaGbmdMitd6kSXxer9g
VITE_FIREBASE_AUTH_DOMAIN=cogni-tensor.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=cogni-tensor
VITE_FIREBASE_STORAGE_BUCKET=cogni-tensor.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=917152688791
VITE_FIREBASE_APP_ID=1:917152688791:web:a6802b65fad629951017d2
VITE_FIREBASE_MEASUREMENT_ID=G-H13TD2WP1Y
```

## Troubleshooting

### 1. **"Failed to initialize Firebase"**
   - Verify your Firebase configuration in `src/config/firebase.ts`
   - Ensure the Firebase project is active in Firebase Console

### 2. **"Permission denied" in console**
   - Check Firestore security rules
   - Ensure user is authenticated
   - Verify user role permissions

### 3. **"Collection not found"**
   - Create the collection in Firebase Console
   - Or let Firestore auto-create it when you write the first document

### 4. **Auth state not persisting**
   - Check browser's localStorage permissions
   - Ensure cookies are enabled
   - Clear browser cache and try again

## Next Steps

1. **Set up Firestore Security Rules** in Firebase Console
2. **Create indexes** for complex queries in Firebase Console
3. **Configure Email Templates** for password reset and verification
4. **Set up Real-time Listeners** where data needs live updates
5. **Enable Backup and Restore** in Firebase Console for data protection

## Additional Resources

- [Firebase Console](https://console.firebase.google.com/u/0/project/cogni-tensor/overview)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)
