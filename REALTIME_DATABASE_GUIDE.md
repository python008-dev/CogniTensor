# Firebase Realtime Database Integration Guide

Your Firebase Realtime Database is now fully integrated! 🎉

**Database URL:** https://cogni-tensor-default-rtdb.firebaseio.com/

## 🚀 Quick Overview

The Realtime Database allows you to:
- ✅ Store and sync data in real-time
- ✅ Listen to live data updates
- ✅ Support offline functionality
- ✅ Build collaborative features
- ✅ Track user presence/status
- ✅ Handle rapid data changes

## 📚 Available Services

### Realtime Database Service (`realtimeDatabaseService.ts`)

#### **Write Operations**

```typescript
// Set data (overwrites existing)
import { setData } from '../services/realtimeDatabaseService';

await setData('users/userId123', {
  name: 'John Doe',
  status: 'online',
  lastSeen: new Date().toISOString()
});

// Push new entry with auto-generated ID
import { pushData } from '../services/realtimeDatabaseService';

const messageId = await pushData('messages', {
  userId: 'user123',
  text: 'Hello!',
  timestamp: new Date().toISOString()
});

// Update existing data (merges)
import { updateData } from '../services/realtimeDatabaseService';

await updateData('users/userId123', {
  status: 'offline',
  lastSeen: new Date().toISOString()
});

// Delete data
import { deleteData } from '../services/realtimeDatabaseService';

await deleteData('users/userId123');
```

#### **Read Operations**

```typescript
// Read data once
import { readData } from '../services/realtimeDatabaseService';

const userData = await readData('users/userId123');
console.log(userData); // { name: 'John Doe', status: 'online', ... }

// Get as array
import { getAsArray } from '../services/realtimeDatabaseService';

const allUsers = await getAsArray('users');
// Returns: [{ id: 'userId1', name: 'John', ... }, ...]

// Check if path exists
import { pathExists } from '../services/realtimeDatabaseService';

const exists = await pathExists('users/userId123');
```

#### **Real-Time Listeners**

```typescript
// Listen to all changes at a path
import { listenToData } from '../services/realtimeDatabaseService';

const unsubscribe = listenToData(
  'users/userId123',
  (userData) => {
    console.log('User data updated:', userData);
    // Component re-renders with new data
  },
  (error) => {
    console.error('Error:', error);
  }
);

// Stop listening
unsubscribe();

// Listen to new child additions
import { listenToChildAdded } from '../services/realtimeDatabaseService';

const unsubscribeNew = listenToChildAdded(
  'messages',
  (messageId, messageData) => {
    console.log(`New message ${messageId}:`, messageData);
  }
);

// Listen to child changes
import { listenToChildChanged } from '../services/realtimeDatabaseService';

const unsubscribeChanged = listenToChildChanged(
  'messages',
  (messageId, messageData) => {
    console.log(`Message ${messageId} changed:`, messageData);
  }
);

// Listen to child removals
import { listenToChildRemoved } from '../services/realtimeDatabaseService';

const unsubscribeRemoved = listenToChildRemoved(
  'messages',
  (messageId) => {
    console.log(`Message ${messageId} was deleted`);
  }
);
```

#### **Special Operations**

```typescript
// Increment a value
import { incrementValue } from '../services/realtimeDatabaseService';

await incrementValue('stats/totalUsers', 1); // Adds 1 to totalUsers

// Get item count
import { getItemCount } from '../services/realtimeDatabaseService';

const messageCount = await getItemCount('messages');
console.log(`Total messages: ${messageCount}`);

// Setup presence/online tracking
import { setupPresenceTracking } from '../services/realtimeDatabaseService';

const unsubscribePresence = setupPresenceTracking('userId123');
// User status will be tracked
// Call unsubscribePresence() to go offline
```

## 🎣 Custom React Hooks

### `useRealtimeData(path)`
Listen to all real-time changes at a path.

```typescript
import { useRealtimeData } from '../services';

function UserCard({ userId }) {
  const { data, loading, error } = useRealtimeData(`users/${userId}`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h3>{data?.name}</h3>
      <p>Status: {data?.status}</p>
    </div>
  );
}
```

### `useRealtimeArray(path)`
Listen to data as an array.

```typescript
import { useRealtimeArray } from '../services';

function MessagesList() {
  const { items, loading, error } = useRealtimeArray('messages');

  return (
    <div>
      {items.map((msg) => (
        <div key={msg.id}>{msg.text}</div>
      ))}
    </div>
  );
}
```

### `useRealtimeChildAdded(path)`
Listen only to new items being added.

```typescript
import { useRealtimeChildAdded } from '../services';

function LiveNotifications() {
  const { newItems, loading, error } = useRealtimeChildAdded('notifications');

  return (
    <div>
      {newItems.map((item) => (
        <div key={item.key} className="new-notification">
          {item.data.message}
        </div>
      ))}
    </div>
  );
}
```

### `useRealtimeChildChanged(path)`
Listen to items that changed.

```typescript
import { useRealtimeChildChanged } from '../services';

function UserStatusUpdates() {
  const { changedItems } = useRealtimeChildChanged('users');

  return (
    <div>
      {changedItems.map((item) => (
        <div key={item.key}>
          {item.data.name} is now {item.data.status}
        </div>
      ))}
    </div>
  );
}
```

### `useRealtimeChildRemoved(path)`
Listen to items being deleted.

```typescript
import { useRealtimeChildRemoved } from '../services';

function RemovedItems() {
  const { removedKeys } = useRealtimeChildRemoved('items');

  return (
    <div>
      {removedKeys.map((key) => (
        <p key={key}>Item {key} was removed</p>
      ))}
    </div>
  );
}
```

### `useReadOnce(path)`
Read data once (not real-time).

```typescript
import { useReadOnce } from '../services';

function InitialLoad({ userId }) {
  const { data, loading, error } = useReadOnce(`users/${userId}`);

  return <div>{data?.name}</div>;
}
```

### `useRealtimeWrite()`
Write, update, push, or delete data.

```typescript
import { useRealtimeWrite } from '../services';

function UpdateProfile() {
  const { write, updateValue, pushValue, deleteValue, loading, error } = useRealtimeWrite();

  const handleAddMessage = async () => {
    try {
      const messageId = await pushValue('messages', {
        text: 'New message',
        timestamp: new Date().toISOString()
      });
      console.log('Message created:', messageId);
    } catch (err) {
      console.error('Failed to add message:', err);
    }
  };

  const handleUpdateStatus = async () => {
    try {
      await updateValue(`users/${userId}`, {
        status: 'away',
        lastUpdated: new Date().toISOString()
      });
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  return (
    <div>
      <button onClick={handleAddMessage} disabled={loading}>
        {loading ? 'Saving...' : 'Add Message'}
      </button>
      <button onClick={handleUpdateStatus} disabled={loading}>
        Set Away
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
```

### `useRealtimeValue(path)`
Combined hook for reading and writing.

```typescript
import { useRealtimeValue } from '../services';

function EditableCounter() {
  const { data, write, updateValue, loading } = useRealtimeValue('stats/counter');

  const handleIncrement = async () => {
    await updateValue('stats/counter', { value: (data?.value || 0) + 1 });
  };

  return (
    <div>
      <p>Count: {data?.value || 0}</p>
      <button onClick={handleIncrement} disabled={loading}>
        Increment
      </button>
    </div>
  );
}
```

## 💾 Database Structure Examples

### User Presence Tracking
```
/status
  /userId1
    - state: "online" | "offline"
    - lastChanged: "2024-03-15T10:30:00Z"
  /userId2
    - state: "online"
    - lastChanged: "2024-03-15T10:31:00Z"
```

### Real-Time Messages
```
/messages
  /msg1
    - userId: "user123"
    - text: "Hello!"
    - timestamp: "2024-03-15T10:30:00Z"
  /msg2
    - userId: "user456"
    - text: "Hi there!"
    - timestamp: "2024-03-15T10:30:05Z"
```

### Active Collaborators
```
/projects/project123/activeUsers
  /user1: true
  /user2: true
  /user3: false
```

### Real-Time Notifications
```
/notifications/userId123
  /notif1
    - type: "message"
    - from: "user456"
    - message: "You have a new message"
    - read: false
    - timestamp: "2024-03-15T10:30:00Z"
```

## 🏗️ Complex Example: Live Chat

```typescript
import { useState } from 'react';
import { useRealtimeArray, useRealtimeWrite, useAuthStore } from '../services';

function LiveChat({ roomId }) {
  const { user } = useAuthStore();
  const { items: messages, loading } = useRealtimeArray(`chatRooms/${roomId}/messages`);
  const { pushValue, loading: sending } = useRealtimeWrite();
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = async () => {
    if (!messageText.trim()) return;

    try {
      await pushValue(`chatRooms/${roomId}/messages`, {
        userId: user?.id,
        userName: user?.name,
        text: messageText,
        timestamp: new Date().toISOString(),
        read: false
      });
      setMessageText('');
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  return (
    <div className="chat">
      <div className="messages">
        {loading ? (
          <p>Loading messages...</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="message">
              <strong>{msg.data.userName}:</strong> {msg.data.text}
              <small>{new Date(msg.data.timestamp).toLocaleTimeString()}</small>
            </div>
          ))
        )}
      </div>

      <div className="input">
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Type a message..."
          disabled={sending}
        />
        <button onClick={handleSendMessage} disabled={sending}>
          {sending ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
}

export default LiveChat;
```

## 🔐 Realtime Database Security Rules

Set these rules in Firebase Console > Realtime Database > Rules:

```json
{
  "rules": {
    "status": {
      "$userId": {
        ".read": true,
        ".write": "$userId === auth.uid"
      }
    },
    "messages": {
      "$messageId": {
        ".read": true,
        ".write": "auth !== null",
        ".validate": "newData.hasChildren(['userId', 'text', 'timestamp'])"
      }
    },
    "users": {
      "$userId": {
        ".read": true,
        ".write": "$userId === auth.uid",
        ".validate": "newData.hasChildren(['name', 'status'])"
      }
    },
    "chatRooms": {
      "$roomId": {
        "messages": {
          "$messageId": {
            ".read": true,
            ".write": "auth !== null",
            ".validate": "newData.hasChildren(['userId', 'text', 'timestamp'])"
          }
        }
      }
    }
  }
}
```

## 🆚 Firestore vs Realtime Database

**Use Realtime Database for:**
- ✅ Real-time collaborative features
- ✅ Live messaging/chat
- ✅ Presence tracking
- ✅ Leaderboards
- ✅ Counters and statistics
- ✅ Simple JSON data

**Use Firestore for:**
- ✅ Complex queries
- ✅ Large datasets
- ✅ Full-text search
- ✅ Transactions
- ✅ Offline persistence
- ✅ Document-based structure

## 💡 Best Practices

1. **Always unsubscribe from listeners** to avoid memory leaks:
   ```typescript
   useEffect(() => {
     const unsubscribe = listenToData('path', callback);
     return () => unsubscribe(); // Cleanup
   }, []);
   ```

2. **Use specific paths** instead of reading entire database:
   ```typescript
   // ✅ Good: Specific path
   listenToData('users/userId123', callback);

   // ❌ Bad: Entire users tree
   listenToData('users', callback);
   ```

3. **Denormalize data** for better performance:
   ```typescript
   // Instead of storing references, store actual data
   {
     messages: {
       msg1: {
         userId: "user123",
         userName: "John",  // Denormalized
         text: "Hello"
       }
     }
   }
   ```

4. **Index frequently queried fields** in Firebase Console

5. **Use transactions** for critical data:
   ```typescript
   import { performTransaction } from '../services';

   await performTransaction('stats/totalPoints', (current) => {
     return (current || 0) + 100;
   });
   ```

6. **Clean up old data** periodically using Cloud Functions

## 📖 More Resources

- [Firebase Realtime Database Docs](https://firebase.google.com/docs/database)
- [Good vs Bad Data Structures](https://firebase.google.com/docs/database/structure-data)
- [Realtime Database Rules](https://firebase.google.com/docs/database/security)
- [Offline Persistence](https://firebase.google.com/docs/database/offline-capabilities)

## 🧪 Testing

Test your realtime database in the Firebase Console:
1. Go to Firestore Database
2. Click "Realtime Database" tab
3. Use the data editor to add/modify data
4. Watch your app react to changes in real-time!

---

**Your realtime database is ready! Start building collaborative features!** 🚀
