# Online Business School: Frontend

Frontend for the Online Business School, an online school with live and
recorded lectures. Built by the LIA student team.

> Status: in development. The backend is not connected yet. The website uses
> a mock API with fake test data.

## Tech

- React + TypeScript
- Vite
- React Router

## Getting started

1. Clone the repository: `git clone <repository-url>`
2. Go to the folder: `cd online-business-school-frontend`
3. Install dependencies: `npm install`
4. Start the dev server: `npm run dev`
5. Open http://localhost:5173

### Scripts

| Command           | What it does                           |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the dev server                   |
| `npm run build`   | Type check and build (run before a PR) |
| `npm run lint`    | Run ESLint                             |
| `npm run preview` | Preview the production build           |

## Test accounts (fake data)

These accounts only exist in `src/api/mockData.ts` and are used for testing
until the backend is connected.

| Role    | Email            | Password     |
| ------- | ---------------- | ------------ |
| Student | student@test.com | password123  |
| Admin   | admin@test.com   | admin12345   |
| Teacher | teacher@test.com | teacher12345 |

The test student has three different course states, so every case can be
tested:

| Course             | Status for the test student    |
| ------------------ | ------------------------------ |
| Marketing basics   | Confirmed (lectures available) |
| Leadership         | Pending (has a payment link)   |
| Financial analysis | Not applied yet (can apply)    |

## Roles and start pages

| Role    | Start page | Can access                                                       |
| ------- | ---------- | ---------------------------------------------------------------- |
| Student | /dashboard | Courses, My courses, Lectures, Student info                      |
| Teacher | /teacher   | Teacher area, my courses, create course, add and manage lectures |
| Admin   | /admin     | Admin area, enrollments, new course                              |

Route protection in the frontend is only for user experience. The backend
must check roles and course access too.

The "Student info" link in the header is only shown to logged-in students
(not to logged-out users, admins or teachers). The page itself is protected
by `ProtectedRoute`.

## Pages

- Public: Home, Courses, Course details, Login, Register
- Student: Dashboard, My courses, Lectures (/courses/:id/lectures), Student info
- Admin: /admin, /admin/enrollments, /admin/courses/new
- Teacher: /teacher, /teacher/courses, /teacher/courses/new,
  /teacher/lectures/new, /teacher/lectures, /teacher/lectures/:id/edit
- Error pages: 403 (no access), 404 (not found)

## Features

- Registration with field validation
- Login with role-based start pages
- Courses with unique course code
- Course duration in hours or weeks
- Students apply to a course on the course page (see Enrollment flow)
- Lectures page for each course, only for students with a Confirmed enrollment
- Home page with clickable cards (Courses, Lectures, Student info)
- Admin confirms or rejects enrollments
- Admin creates courses (form with validation)
- Footer that stays at the bottom of the page
- Lectures are either Live or Recorded. Live lectures have a date and time
- Students see a Live/Recorded badge and the lecture time in their own time zone
- Teachers add, edit and delete lectures, and see them per course
- Teachers see the courses they teach (My courses) and can create courses.
  The creator becomes the main teacher
- The lecture pages list only the courses the teacher teaches

## Lectures (live and recorded)

A `Lecture` has a `type`: `"live"` or `"recorded"` (`LectureType` in
`src/types/index.ts`).

| Field      | Live                 | Recorded             |
| ---------- | -------------------- | -------------------- |
| `link`     | Required, `https://` | Required, `https://` |
| `startsAt` | Required (ISO, UTC)  | Not used             |

- The teacher enters the lecture time in their own time zone (the browser's)
- `startsAt` is stored in UTC with a `Z`, for example
  `"2026-12-15T13:00:00Z"`. The backend should store UTC too
- Students see the time in their own time zone with the zone name, for
  example `15 Dec 2026, 14:00 CET` (`formatLectureTime`)
- `order` is set by the API (number of lectures + 1). When a lecture is
  deleted the remaining lectures are renumbered, so there are no gaps
- The form is `LectureForm` and the checks are in `validateLecture`
- Teacher pages: `/teacher/lectures/new` (add), `/teacher/lectures`
  (choose a course, see the lectures, edit or delete with confirmation)
  and `/teacher/lectures/:id/edit` (edit). The course cannot be changed
  when editing
- To test, log in as the teacher and use a link like
  `https://example.com/test-lecture`

Notes:

- The checks in the frontend are only for user experience. The backend must
  check that the teacher owns the course
- Whether all teachers of a course, or only the main teacher, can change
  its lectures is not decided yet (question for the customer)

## Teachers and courses
A course has one main teacher and can have more teachers. The link is a
`CourseTeacher` (`src/types/index.ts`):

| Field       | Meaning                          |
|-------------|----------------------------------|
| `courseId`  | The course                       |
| `teacherId` | The teacher (user id)            |
| `isMain`    | `true` for the main teacher      |

- `getTeacherCourses(teacherId)` returns the teacher's courses with `isMain`
  (`TeacherCourse`). It is used by My courses (/teacher/courses)
- `getTeacherCourseList(teacherId)` returns only the courses. It is used by
  the lecture pages
- `createCourse(data, teacherId?)` adds a `CourseTeacher` link with
  `isMain: true` when `teacherId` is given. Courses created by an admin have no
  teacher yet
- `NewCourse` (`CourseForm`) is shared by admin (/admin/courses/new) and teacher
  (/teacher/courses/new). Admin is sent to /courses, teacher to /teacher/courses
- The test teacher teaches Marketing basics (main teacher) and Leadership.
  Financial analysis has no teacher in the mock data

Notes:
- The checks in the frontend are only for user experience. The backend must
  check which courses a teacher can see and create lectures for

## Enrollment statuses

| Status    | Meaning                                      |
| --------- | -------------------------------------------- |
| Pending   | Applied, waiting for the admin               |
| Confirmed | Confirmed by the admin, the course is active |
| Rejected  | Rejected by the admin                        |
| Completed | The course is finished                       |

The type is `EnrollmentStatus` in `src/types/index.ts`.

## Enrollment flow

1. The student clicks **Apply** on the course page. This creates an
   enrollment with status `Pending` (`createEnrollment`). A student can only
   apply once per course
2. While `Pending`, the page says to pay and wait for confirmation. If the
   course has a `paymentUrl`, a "Go to payment" link opens the external
   payment page in a new tab
3. The admin confirms or rejects the enrollment in `/admin/enrollments`
4. When the status is `Confirmed`, My Courses shows "Go to lectures" and the
   lectures page is open for the student

Notes:

- `paymentUrl` is an optional field on `Course`. The mock data uses a
  placeholder link. It is not in the admin course form yet
- The payment flow is not confirmed with the customer yet
- Only `Confirmed` gives access to the lectures. Whether `Completed` should
  keep the access is not decided yet
- The checks in the frontend are only for user experience. The backend must
  check duplicate applications, the owner of the enrollment and the access to
  lectures

## Grading scale

- The scale is A–F, where F is fail and A–E are pass
- It is defined in one place: `src/utils/grades.ts` (`GRADES`, `Grade`,
  `isPassing`)
- Grades are stored as text (`"A"`), not numbers
- To change the scale, update `GRADES` and check `isPassing`
- Not used in the UI yet (groundwork for teacher grading and student results)

## Data loading (useFetch)

`src/hooks/useFetch.ts` is a hook for loading data in pages. It returns
`data`, `loading`, `error` and `reload`.

```
const { data, loading, error, reload } = useFetch(fetcher, deps)
```

- `fetcher`: a function that returns a promise (for example `getCourses`)
- `deps`: a list of values that trigger a new fetch when they change
- `data` is `null` until the data has loaded, so check it before using it
- Call `reload()` to fetch again (for example after confirming an enrollment)

## Styling

- Global CSS variables are in `src/index.css` (`:root`): colors, border radius
  and font. Use `var(--color-primary)` etc. instead of hardcoded values
- Shared button style: `className="btn"` (works on `<button>` and on links).
  It has hover and keyboard focus styles. Set spacing per component, for
  example `.course-form .btn { margin-top: 1rem; }`
- CSS in Vite is global, so use unique class names (for example
  `course-card`, not `card`)
- The layout wrapper `app-layout` / `app-content` in `App.tsx` keeps the
  footer at the bottom

## Mock API

All data comes from src/api/api.ts and mockData.ts. Changes (new courses, new lectures, applications, enrollment status) are lost when the page is reloaded. It will be replaced by real backend calls later.

## Project structure

```
src/
  api/          Mock API (replaced by real backend calls later)
  components/   Reusable parts (Header, Footer, Card, CourseCard, CourseForm, LectureForm, ProtectedRoute)
  context/      AuthContext (logged-in user)
  hooks/        useFetch (loading, error and data for pages)
  pages/        Pages (Home, Courses, Login, Register, Dashboard ...)
  types/        Shared TypeScript types
  utils/        Helper functions (validateRegister, validateCourse, validateLecture, formatLectureTime, toLocalInputValue, getHomePath, grades)
```

## Workflow

- One branch per task, named feature/..., fix/... or docs/...
- Always start from an updated main: `git checkout main`, `git pull`, then
  create the branch
- Open a pull request to main when the task is done
- Use the same format in every pull request description: What, Why,
  How to review, Note
- Run `npm run build` before opening a pull request
- Ask a teammate to review your pull request (use Reviewers in GitHub)
- Pull requests need at least one approval before merging
- To update your branch, merge `main` into it (never another feature branch)
- Until further notice: the repository owner (Linda) may merge using the
  bypass if nobody has reviewed after 2 hours (next day if the pull request
  was opened at night)
- Leave a comment in the pull request when merging without review
