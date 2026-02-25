# Realtime Database: Practical Examples for CogniTensor

This guide shows how to use the Realtime Database in CogniTensor for various features.

## 👥 User Presence & Status Tracking

### Track who's online
```typescript
import { useEffect } from 'react';
import { useAuthStore } from '../store';
import { setData, listenToData } from '../services';

function OnlineUsers() {
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user) return;

    // Mark user as online
    setData(`/status/${user.id}`, {
      userId: user.id,
      name: user.name,
      state: 'online',
      lastChanged: new Date().toISOString()
    });

    // Listen to all online users
    const unsubscribe = listenToData('/status', (statuses) => {
      const onlineUsers = Object.entries(statuses || {})
        .filter(([_, status]: any) => status.state === 'online')
        .map(([_, status]: any) => status);
      
      console.log('Online users:', onlineUsers);
    });

    // Cleanup: Mark as offline when component unmounts
    return () => {
      unsubscribe();
      setData(`/status/${user.id}/state`, 'offline');
    };
  }, [user]);

  return <div>User status tracking active</div>;
}

export default OnlineUsers;
```

### Show online badge on user cards
```typescript
import { useRealtimeData } from '../services';

function UserCard({ userId }) {
  const { data: status } = useRealtimeData(`/status/${userId}`);

  return (
    <div className="user-card">
      <h3>John Doe</h3>
      <span className={`badge ${status?.state}`}>
        {status?.state === 'online' ? '🟢 Online' : '⚪ Offline'}
      </span>
    </div>
  );
}
```

## 💬 Real-Time Notifications

### Send notification to a user
```typescript
import { pushData } from '../services';

async function notifyUser(userId: string, message: string) {
  await pushData(`/notifications/${userId}`, {
    id: Date.now(),
    message: message,
    type: 'info',
    timestamp: new Date().toISOString(),
    read: false
  });
}

// Usage
await notifyUser('user123', 'You have been assigned to a new project');
```

### Display real-time notifications
```typescript
import { useRealtimeArray } from '../services';

function NotificationCenter() {
  const { user } = useAuthStore();
  const { items: notifications } = useRealtimeArray(
    user ? `/notifications/${user.id}` : null
  );

  const unreadCount = notifications.filter(n => !n.data.read).length;

  return (
    <div className="notification-center">
      <h3>Notifications ({unreadCount})</h3>
      {notifications.map(notif => (
        <div key={notif.id} className={notif.data.read ? 'read' : 'unread'}>
          {notif.data.message}
        </div>
      ))}
    </div>
  );
}
```

## 🎯 Project Team Real-Time Updates

### Track active team members on a project
```typescript
import { useEffect } from 'react';
import { useAuthStore } from '../store';
import { setData, deleteData, useRealtimeArray } from '../services';

function ProjectTeamView({ projectId }) {
  const { user } = useAuthStore();
  const { items: activeMembers } = useRealtimeArray(
    `/projects/${projectId}/activeMembers`
  );

  useEffect(() => {
    if (!user || !projectId) return;

    // Add user to active members
    setData(`/projects/${projectId}/activeMembers/${user.id}`, {
      userId: user.id,
      name: user.name,
      role: user.role,
      joinedAt: new Date().toISOString()
    });

    // Remove when component unmounts
    return () => {
      deleteData(`/projects/${projectId}/activeMembers/${user.id}`);
    };
  }, [user, projectId]);

  return (
    <div className="team">
      <h4>Active Team Members ({activeMembers.length})</h4>
      {activeMembers.map(member => (
        <div key={member.id}>
          <span className="online-indicator">●</span>
          {member.data.name}
        </div>
      ))}
    </div>
  );
}
```

## 📊 Real-Time Statistics & Counters

### Track project metrics
```typescript
import { updateData, useRealtimeValue } from '../services';

async function incrementProjectViews(projectId: string) {
  await updateData(`/projects/${projectId}/stats`, {
    views: (await readData(`/projects/${projectId}/stats/views`)) + 1
  });
}

function ProjectStats({ projectId }) {
  const { data: stats } = useRealtimeValue(`/projects/${projectId}/stats`);

  return (
    <div className="stats">
      <p>Views: {stats?.views || 0}</p>
      <p>Applications: {stats?.applications || 0}</p>
      <p>Completion Rate: {stats?.completionRate || 0}%</p>
    </div>
  );
}
```

## 🏆 Leaderboard with Real-Time Updates

### Update user score
```typescript
import { updateData } from '../services';

async function updateUserScore(userId: string, points: number) {
  await updateData(`/leaderboard/${userId}`, {
    userId: userId,
    points: points,
    timestamp: new Date().toISOString()
  });
}
```

### Display live leaderboard
```typescript
import { useRealtimeArray } from '../services';

function Leaderboard() {
  const { items: scores } = useRealtimeArray('/leaderboard');

  // Sort by score
  const sorted = [...scores].sort(
    (a, b) => (b.data.points || 0) - (a.data.points || 0)
  );

  return (
    <div className="leaderboard">
      {sorted.slice(0, 10).map((entry, index) => (
        <div key={entry.id} className="leaderboard-entry">
          <span className="rank">#{index + 1}</span>
          <span className="name">{entry.data.userId}</span>
          <span className="points">{entry.data.points} pts</span>
        </div>
      ))}
    </div>
  );
}
```

## 👥 Collaborative Real-Time Editing

### Track who's editing what
```typescript
import { useEffect } from 'react';
import { useAuthStore } from '../store';
import { setData, deleteData, useRealtimeArray } from '../services';

function CollaborativeEditor({ documentId }) {
  const { user } = useAuthStore();
  const { items: editors } = useRealtimeArray(
    `/documents/${documentId}/activeEditors`
  );

  useEffect(() => {
    if (!user || !documentId) return;

    // Add user as active editor
    setData(`/documents/${documentId}/activeEditors/${user.id}`, {
      userId: user.id,
      name: user.name,
      cursor: { line: 0, column: 0 },
      lastActive: new Date().toISOString()
    });

    // Remove when done
    return () => {
      deleteData(`/documents/${documentId}/activeEditors/${user.id}`);
    };
  }, [user, documentId]);

  return (
    <div className="editor">
      <div className="active-editors">
        Active: {editors.map(e => e.data.name).join(', ')}
      </div>
      {/* Editor content */}
    </div>
  );
}
```

## 🎬 Activity Feed / Timeline

### Log activities in real-time
```typescript
import { pushData } from '../services';

async function logActivity(userId: string, action: string, details: any) {
  await pushData('/activities', {
    userId: userId,
    action: action,
    details: details,
    timestamp: new Date().toISOString()
  });
}

// Usage examples
await logActivity(user.id, 'project_created', { projectId: 'p123' });
await logActivity(user.id, 'user_added_to_team', { teamId: 't456' });
await logActivity(user.id, 'skill_endorsed', { skill: 'React' });
```

### Display activity feed
```typescript
import { useRealtimeChildAdded } from '../services';

function ActivityFeed() {
  const { newItems } = useRealtimeChildAdded('/activities');

  return (
    <div className="activity-feed">
      {newItems.map(activity => (
        <div key={activity.key} className="activity">
          <p>{activity.data.userId} {activity.data.action}</p>
          <small>{new Date(activity.data.timestamp).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
```

## 🤝 Match Request Updates

### Send & track match requests in real-time
```typescript
import { pushData, updateData, useRealtimeArray } from '../services';

// Send match request
async function sendMatchRequest(fromUserId: string, toUserId: string, projectId: string) {
  const requestId = await pushData(`/matchRequests/${toUserId}`, {
    fromUserId: fromUserId,
    projectId: projectId,
    status: 'pending',
    sentAt: new Date().toISOString()
  });

  return requestId;
}

// Accept match request
async function acceptMatchRequest(userId: string, requestId: string) {
  await updateData(`/matchRequests/${userId}/${requestId}`, {
    status: 'accepted',
    acceptedAt: new Date().toISOString()
  });
}

// View received requests
function PendingMatches({ userId }) {
  const { items: requests } = useRealtimeArray(`/matchRequests/${userId}`);

  const pending = requests.filter(r => r.data.status === 'pending');

  return (
    <div className="pending-matches">
      <h3>Pending Match Requests ({pending.length})</h3>
      {pending.map(req => (
        <div key={req.id}>
          <p>Project: {req.data.projectId}</p>
          <button onClick={() => acceptMatchRequest(userId, req.id)}>
            Accept
          </button>
        </div>
      ))}
    </div>
  );
}
```

## 🔔 Alert & Reminder System

### Create persistent reminders
```typescript
import { pushData } from '../services';

async function createReminder(userId: string, title: string, dueDate: string) {
  await pushData(`/reminders/${userId}`, {
    title: title,
    dueDate: dueDate,
    completed: false,
    createdAt: new Date().toISOString()
  });
}

// Listen to user reminders
function RemindersList({ userId }) {
  const { items: reminders } = useRealtimeArray(`/reminders/${userId}`);

  const pending = reminders.filter(r => !r.data.completed);

  return (
    <div className="reminders">
      {pending.map(reminder => (
        <div key={reminder.id} className="reminder-item">
          <h4>{reminder.data.title}</h4>
          <p>Due: {new Date(reminder.data.dueDate).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}
```

## 📌 Key Takeaways

1. **Always clean up subscriptions** in useEffect return function
2. **Use specific paths** to reduce bandwidth
3. **Denormalize data** when needed for performance
4. **Set proper security rules** in Firebase Console
5. **Index frequently accessed paths** for better performance
6. **Combine Firestore + Realtime DB** - Use Firestore for complex queries, Realtime DB for live features

## 🚀 What's Possible

With your realtime database setup, you can build:
- ✅ Live chat and messaging
- ✅ Collaborative editing
- ✅ Real-time notifications
- ✅ Online presence tracking
- ✅ Live leaderboards & rankings
- ✅ Real-time collaboration tools
- ✅ Activity feeds
- ✅ Multiplayer features
- ✅ Live dashboards
- ✅ Instant updates across devices

---

**Start building real-time features today!** 🎉
