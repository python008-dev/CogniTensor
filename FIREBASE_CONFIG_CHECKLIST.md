# Firebase Configuration Checklist

Use this checklist to ensure your Firebase setup is complete and secure.

## ✅ Firebase Console Setup

### Authentication Configuration
- [ ] Go to Firebase Console > Authentication
- [ ] Enable **Email/Password** sign-in method
  - [ ] Ensure "Email enumeration protection" is disabled (optional, for development)
- [ ] Configure password reset email template
  - [ ] Go to Templates tab
  - [ ] Customize password reset email
- [ ] Set up authorized domains
  - [ ] Click on "Authorized domains"
  - [ ] Add `localhost` for development
  - [ ] Add your production domain

### Firestore Database Setup
- [ ] Go to Firebase Console > Firestore Database
- [ ] Create database (if not exists)
  - [ ] Choose region closest to your users
  - [ ] Start in test mode (for development only!)
  - [ ] Later: Switch to production mode with security rules
- [ ] Create collections:
  - [ ] `users` collection
  - [ ] `projects` collection
  - [ ] `skills` collection
  - [ ] `matchResults` collection

### Cloud Storage Setup (Optional)
- [ ] Go to Firebase Console > Storage
- [ ] Create storage bucket
  - [ ] Choose same region as Firestore
- [ ] Set retention policy for files

## ✅ Application Configuration

### File Structure Verification
- [ ] `src/config/firebase.ts` exists
- [ ] `src/services/authService.ts` exists
- [ ] `src/services/databaseService.ts` exists
- [ ] `src/services/index.ts` exists
- [ ] `src/hooks/firebaseHooks.ts` exists
- [ ] `src/components/firebase/FirebaseProvider.tsx` exists
- [ ] `src/components/firebase/ProtectedRoute.tsx` exists

### Dependencies
- [ ] Run `npm list firebase` and confirm it's installed
- [ ] Check `package.json` has `"firebase": "^10.7.1"`

### Application Code
- [ ] `src/App.tsx` imports and uses `FirebaseProvider`
- [ ] `src/store/index.ts` has Firebase auth methods
- [ ] `src/hooks/index.ts` exports Firebase hooks

## ✅ Security Rules Configuration

### Firestore Security Rules
Go to Firestore > Rules and set these rules:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      allow read: if request.auth != null;
    }

    // Projects collection
    match /projects/{projectId} {
      allow read: if request.auth != null;
      allow create, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
    }

    // Skills collection
    match /skills/{skillId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Match Results collection
    match /matchResults/{matchId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
    }
  }
}
```

- [ ] Copy above rules to Firestore Rules editor
- [ ] Click "Publish"
- [ ] Test rules with Firestore Emulator (optional)

### Cloud Storage Security Rules (if using storage)
Go to Storage > Rules and set:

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

## ✅ Local Development Setup

### Start Development Server
```bash
# Navigate to project folder
cd c:\Users\mohda\OneDrive\Desktop\CogniTensor

# Install dependencies (if not done)
npm install

# Start development server
npm run dev
```

Expected output: `Local: http://localhost:5173/`

### Test Firebase Connection
1. Open `http://localhost:5173/login` in browser
2. Try registering a new account:
   - Email: `test@example.com`
   - Password: `Test1234!`
   - Name: `Test User`
   - Role: `employee`
   - Department: `Testing`
3. Check browser console (F12):
   - Should NOT see "Cannot find module" errors
   - Should NOT see Firebase initialization errors

### Verify Data Creation
1. Go to Firebase Console > Firestore
2. Check `users` collection
3. Look for a document with your test email

## ✅ Authentication Flow Testing

### Test Registration Flow
- [ ] Navigate to `/register`
- [ ] Fill in registration form
- [ ] Click submit
- [ ] Should redirect to dashboard
- [ ] Check Firebase Console > Authentication to see new user

### Test Login Flow
- [ ] Navigate to `/login`
- [ ] Enter registered email and password
- [ ] Click login
- [ ] Should redirect to dashboard
- [ ] User data should display

### Test Logout Flow
- [ ] Click logout button
- [ ] Should redirect to login page
- [ ] localStorage should be cleared

### Test Password Reset
- [ ] Navigate to `/forgot-password` (if you have it)
- [ ] Enter registered email
- [ ] Check email for reset link
- [ ] Click reset link (from Firebase email)
- [ ] Should allow password change

## ✅ Protected Routes Testing

### Test Role-Based Access
- [ ] Register as `admin` - should see admin dashboard
- [ ] Try accessing `/admin` as `employee` - should redirect
- [ ] Register as `manager` - should see manager dashboard
- [ ] Try accessing `/manager` as `employee` - should redirect

### Test Authentication Guard
- [ ] Logout
- [ ] Try accessing `/admin` - should redirect to login
- [ ] Try accessing `/employee` - should redirect to login

## ✅ Database Operations Testing

### Test Creating Projects
```typescript
// In browser console or in a component:
import { createProject } from '../services/databaseService';

const projectId = await createProject({
  name: 'Test Project',
  description: 'Testing',
  status: 'planning',
  startDate: '2024-03-01',
  deadline: '2024-06-01',
  requiredTeamSize: 3,
  currentTeamSize: 0,
  budget: 10000,
  matchAccuracy: 0,
  requiredSkills: [],
  manager: { /* current user */ },
  team: []
});
```

- [ ] No errors in console
- [ ] Check Firestore > projects collection
- [ ] New document should appear

### Test Fetching Projects
```typescript
import { getAllProjects } from '../services/databaseService';

const projects = await getAllProjects();
console.log(projects);
```

- [ ] Should return array of projects
- [ ] Data should match what's in Firestore

## ✅ Error Handling Testing

### Test Invalid Login
- [ ] Go to login page
- [ ] Enter non-existent email: `fake@example.com`
- [ ] Enter any password
- [ ] Should show error message

### Test Invalid Password
- [ ] Go to login page
- [ ] Enter registered email with wrong password
- [ ] Should show error message

### Test Permission Denied
- [ ] Create a test project as manager
- [ ] Try to delete it as employee (modify code temporarily)
- [ ] Should get permission denied error from Firestore

## ✅ Type Safety

### Check TypeScript Compilation
```bash
npm run build
```

Expected: Compiles without errors

- [ ] No TypeScript errors in console
- [ ] No `.env` type errors
- [ ] All imports resolve correctly

## ✅ Email Configuration (Optional but Recommended)

### Set Up Custom Email Templates
1. Go to Firebase Console > Authentication > Templates
2. Customize these templates:
   - [ ] Email verification
   - [ ] Password reset
   - [ ] Email change confirmation
   - [ ] SMSMessage template

3. Add your branding:
   - [ ] Company logo
   - [ ] Custom colors
   - [ ] Personalized messages

## ✅ Monitoring & Logging

### Enable Cloud Logging
- [ ] Go to Firebase Console > Logging (or Cloud Logging)
- [ ] Enable logs for:
  - [ ] Authentication events
  - [ ] Firestore reads/writes
  - [ ] Storage operations

### Set Up Alerts
- [ ] Go to Firebase Console > Alerts
- [ ] Create alerts for:
  - [ ] High spike in failed auth attempts
  - [ ] Unusual Firestore read/write volume
  - [ ] Storage quota warnings

## ✅ Backup & Recovery

### Enable Automated Backups
- [ ] Go to Firebase Console > Firestore
- [ ] Enable backups (Enterprise plan feature)
- [ ] Or manually export data regularly

### Export Data
```bash
# To export Firestore data:
gcloud firestore export gs://your-bucket/backups/backup-name
```

- [ ] Document backup procedure
- [ ] Test restore process

## ✅ Performance Optimization

### Create Firestore Indexes
Firebase will suggest these when needed. Create indexes for:
- [ ] Projects by status and deadline
- [ ] Projects by manager ID
- [ ] Skills by category
- [ ] Match results by score

Monitor at: Firebase Console > Firestore > Indexes

## ✅ Development vs Production

### Development Setup (Current)
- [ ] Using test security rules (allow all)
- [ ] Using development Firebase project
- [ ] Firestore in local timezone
- [ ] Auth in test mode

### Before Production Deployment
- [ ] Switch to production security rules ⚠️ **CRITICAL**
- [ ] Set proper environment variables
- [ ] Configure authorized domains in Auth
- [ ] Enable email verification
- [ ] Set up custom error pages
- [ ] Enable CORS for your domain
- [ ] Configure backups
- [ ] Set up monitoring and alerts
- [ ] Test all features with production rules
- [ ] Load test your database queries

## ✅ Documentation Files Checklist

Make sure these documentation files are present:
- [ ] `FIREBASE_SETUP.md` - Complete setup guide
- [ ] `FIREBASE_QUICK_START.md` - Quick examples
- [ ] `FIREBASE_INTEGRATION_SUMMARY.md` - Overview (this file)
- [ ] `FIREBASE_CONFIG_CHECKLIST.md` - Checklist (you're reading this!)

## 🔍 Troubleshooting Checklist

If things aren't working:

### Check Import Paths
- [ ] All imports use correct relative paths (../)
- [ ] No circular imports
- [ ] File extensions are correct

### Verify Firebase Initialization
```typescript
// In browser console:
import { auth, db } from './config/firebase';
console.log(auth, db); // Should not be undefined
```

### Check Auth State
```typescript
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './config/firebase';

onAuthStateChanged(auth, (user) => {
  console.log('Current user:', user);
});
```

### Monitor Firestore Queries
```typescript
// In browser console:
db._delegate._settings // Should show Firestore config
```

### Check Browser Permissions
- [ ] Allow localStorage
- [ ] Allow cookies
- [ ] Not in private/incognito mode
- [ ] JavaScript enabled

## 📋 Sign-Off Checklist

When everything is working:

- [ ] ✅ Firebase is installed (`npm list firebase`)
- [ ] ✅ Config files are created and error-free
- [ ] ✅ Services are functional and tested
- [ ] ✅ Components render without errors
- [ ] ✅ Authentication flow works (register/login/logout)
- [ ] ✅ Database operations work (create/read/update)
- [ ] ✅ Security rules are configured
- [ ] ✅ TypeScript builds without errors
- [ ] ✅ Protected routes prevent unauthorized access
- [ ] ✅ Error messages display appropriately
- [ ] ✅ Firebase data appears in Firestore

## 🚀 Ready for Next Steps!

Once you've checked everything above:

1. **Integrate Firebase** into your existing pages:
   - Update Login.tsx to use `loginWithFirebase`
   - Update Register.tsx to use `registerWithFirebase`
   - Update ForgotPassword.tsx to use `sendResetEmail`

2. **Replace Mock Data** with real Firestore data:
   - Replace mockData.ts with `getAllProjects()`
   - Replace mock users with `getUsersByRole()`

3. **Add More Features**:
   - Real-time updates with hooks
   - File uploads to Cloud Storage
   - Advanced query filtering

4. **Optimize Performance**:
   - Add Firestore indexes
   - Implement caching
   - Paginate large queries

---

**Congratulations! Your Firebase integration is complete!** 🎉

For questions, refer to the comprehensive guides:
- `FIREBASE_SETUP.md` - Detailed documentation
- `FIREBASE_QUICK_START.md` - Code examples
