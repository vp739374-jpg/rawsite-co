# Firebase Integration Guide

## Setup Steps

### 1. Install Firebase CLI (if not already installed)
```bash
npm install -g firebase-tools
```

### 2. Login to Firebase
```bash
firebase login
```
This will open your browser and ask you to authenticate with your Google account.

### 3. Initialize Firebase Project
The project is already initialized (firebase.json exists), but if you need to reinitialize:
```bash
firebase init
```

### 4. Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

This deploys the security rules defined in `firestore.rules` to your Firebase project. The rules allow:
- **Anyone** to create new documents in the `inquiries` collection
- Only documents with required fields (`firstName`, `email`, `service`, `submittedAt`) are accepted

### 5. Verify Deployment
Check the Firebase Console to confirm:
1. Go to https://console.firebase.google.com
2. Select your project: `rawsiteco-b34fb`
3. Navigate to **Firestore Database**
4. Check the **Rules** tab to see your deployed rules
5. Check the **Data** tab to see submitted inquiries

## Environment Configuration

Your Firebase configuration is already set in `client/src/lib/firebase.ts` with:
- **Project ID**: rawsiteco-b34fb
- **API Key**: AIzaSyDx9dX_0q3b4ECmGYNGCkuoQFcXu0WtycE
- **Auth Domain**: rawsiteco-b34fb.firebaseapp.com

No additional `.env` configuration is needed.

## Form Submission Flow

When a user fills and submits the contact form:

1. Form data is validated on the client
2. Data is sent to Firestore `inquiries` collection
3. Each document includes:
   - `firstName`, `lastName`, `email`, `company`
   - `service`, `budget`, `message`
   - `submittedAt` (timestamp)
   - `read` (boolean, default: false)

4. Success state displays a checkmark
5. Form resets after 3 seconds

## Viewing Submissions

To view submitted inquiries:
1. Go to Firebase Console
2. Open **Firestore Database**
3. Select the `inquiries` collection
4. Browse documents by submission date

## Deploying the Full Application

To deploy the entire website to Firebase Hosting:
```bash
npm run build
firebase deploy
```

This will:
1. Build the Vite application
2. Deploy to Firebase Hosting at: https://rawsiteco-b34fb.web.app
3. Deploy Firestore rules
