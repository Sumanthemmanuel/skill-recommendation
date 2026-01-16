# Firebase Security Rules

This document contains recommended Firebase security rules for the Sattva Edu application. These rules must be applied in the Firebase Console.

## Firestore Security Rules

Go to Firebase Console → Firestore Database → Rules and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection - users can only access their own data
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId
        && request.resource.data.email is string
        && request.resource.data.name is string
        && request.resource.data.name.size() <= 100
        && request.resource.data.email.size() <= 254;
    }
    
    // Assessments collection - users can only access their own assessments
    match /assessments/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.responses is list
        && request.resource.data.responses.size() <= 50;
    }
    
    // Results collection - users can only create/read their own results
    match /results/{resultId} {
      allow read: if request.auth != null 
        && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null 
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.responses is list
        && request.resource.data.responses.size() <= 50;
      allow update, delete: if false; // Results are immutable
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Realtime Database Security Rules

Go to Firebase Console → Realtime Database → Rules and paste:

```json
{
  "rules": {
    "visitors": {
      "total": {
        ".read": true,
        ".write": true,
        ".validate": "newData.isNumber() && newData.val() >= data.val()"
      },
      "fingerprints": {
        "$fingerprint": {
          ".read": true,
          ".write": "!data.exists()",
          ".validate": "newData.hasChildren(['timestamp']) && newData.child('timestamp').isNumber()"
        }
      }
    },
    "$other": {
      ".read": false,
      ".write": false
    }
  }
}
```

## How to Apply

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your Sattva Edu project
3. For **Firestore**: Navigate to Firestore → Rules → paste the Firestore rules → Publish
4. For **Realtime Database**: Navigate to Realtime Database → Rules → paste the JSON rules → Publish

## Security Features

- **Authentication Required**: All sensitive operations require user authentication
- **User Isolation**: Users can only access their own data (assessments, results)
- **Data Validation**: Input lengths and types are validated at the database level
- **Immutable Results**: Assessment results cannot be modified after creation
- **Visitor Counter**: Only allows incrementing (prevents manipulation)
