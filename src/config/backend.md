
# Backend Configuration

## Firebase Setup
1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Authentication with Email/Password
3. Copy your Firebase config and update `src/lib/firebase.ts`

## MongoDB Backend API
You'll need to create a Node.js/Express backend with MongoDB that handles:

### Required API Endpoints:

#### Authentication & Profile
- `POST /api/profile` - Create user profile
- `GET /api/profile/:userId` - Get user profile
- `PUT /api/profile/:userId` - Update user profile
- `GET /api/user-roles/:userId` - Get user roles
- `POST /api/user-roles` - Assign user role

#### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:courseId` - Get course details
- `POST /api/courses` - Create course (admin/instructor only)

#### Enrollments
- `GET /api/enrollments/:studentId` - Get student enrollments
- `POST /api/enrollments` - Create enrollment
- `GET /api/enrollments/check/:studentId/:courseId` - Check enrollment exists

#### Parent-Student Relationships
- `GET /api/parent-student-check/:parentId/:studentId` - Verify parent relationship

### Environment Variables Needed:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Secret for JWT token verification
- `FIREBASE_PROJECT_ID` - Your Firebase project ID

### Example Backend Tech Stack:
- Node.js + Express
- MongoDB + Mongoose
- Firebase Admin SDK (for token verification)
- JWT for session management
