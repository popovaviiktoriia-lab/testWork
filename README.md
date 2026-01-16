# Learning Management System 

A full-stack MERN application for teachers and students to manage courses, learning progress, and assessments.

The system supports authentication, role-based access control implemented through the CASL library, taking as a basis RBAC methods, which ensures a clear delineation of users and their corresponding responsibilities. To implement additional security at the database level, the bcrypt algorithm is added to the project to hash **(bcrypt library)** the password if the database is compromised. Persistent connection, and protected routes, to ensure data security and integrity.

---

## Inside

- User authentication with **JWT + refresh tokens** (you will find it in **src->Login->Login.js** and **routes->studentRoute.js** folders)
- **Role-based access** (you will find it in **src->ability->casl.js** folder)
- Persistent login across page reloads **PersistentLogin.js**
- Protected routes **ProtectedRoute.js**
- Course creation and enrollment (basic CRUD)
- Structured **MongoDB schemas** for users, courses, and answers (you will find it in **schema** folder)
- Simple libraries implementations for user-friendly UI (MUI,toast, lottie)

---
## Senario for the teacher
- Log in with credentials **Email: `teacher@mail.com` Password: `111`**
- See the stidents answers by clicking on **Check Student's Answers**
- Approve or disapprove the answer
- To update the the course information click the **Course** button and **Change course** button (on the Card component)
- Create the new course or update/delete the exesting one by pressing **Create new course**/**Delete the course** button
---
## Senario for the student
- Log in with credentials **Email: `student@mail.com` Password: `111`**
- Subscribe/unsubscribe to the course by going to **All courses**/**My courses** button
- Answer the questions by clicking on course card (to answer you should be enrolled to the course)
- Change personal information if needed by clicking **Change information** button

---

**Database**
- MongoDB

## Installation & Run

### Client
```bash
npm install
npm start

```
### Server
```bash
node start
