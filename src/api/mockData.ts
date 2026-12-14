import type { Course, User, Enrollment, Lecture, CourseTeacher } from "../types";

export const mockCourses: Course[] = [
  {
    id: 1,
    title: "Marketing basics",
    description:
      "Learn the fundamentals of marketing and how to reach customers.",
    imageUrl: "/images/Marketing.jpg",
    duration: 6,
    durationUnit: "weeks",
    price: 290,
    code: "MKT101",
  },
  {
    id: 2,
    title: "Leadership",
    description: "Develop your leadership skills and learn to guide teams.",
    imageUrl: "/images/Leadership.jpg",
    duration: 60,
    durationUnit: "hours",
    price: 390,
    code: "LDR101",
    paymentUrl: "https://example.com/pay-leadership",
  },
  {
    id: 3,
    title: "Financial analysis",
    description:
      "Understand financial statements and make better business decisions.",
    imageUrl: "/images/Finance.jpg",
    duration: 4,
    durationUnit: "weeks",
    price: 240,
    code: "FIN101",
  },
];

export type MockUser = User & { password: string };

export const mockUsers: MockUser[] = [
  {
    id: 1,
    name: "Test Student",
    email: "student@test.com",
    roles: ["student"],
    password: "password123",
  },
  {
    id: 2,
    name: "Test Admin",
    email: "admin@test.com",
    roles: ["admin"],
    password: "admin12345",
  },
  {
    id: 3,
    name: "Test Teacher",
    email: "teacher@test.com",
    roles: ["teacher"],
    password: "teacher12345",
  },
];

export const mockEnrollments: Enrollment[] = [
  { id: 1, userId: 1, courseId: 1, status: "Confirmed" },
  { id: 2, userId: 1, courseId: 2, status: "Pending" },
];

export const mockLectures: Lecture[] = [
  // Marketing basics (courseId 1)
  {
    id: 1,
    courseId: 1,
    title: "Introduction to marketing",
    link: "https://example.com/marketing-1",
    order: 1,
    type: "recorded",
  },
  {
    id: 2,
    courseId: 1,
    title: "Know your customer",
    link: "https://example.com/marketing-2",
    order: 2,
    type: "live",
    startsAt: "2026-12-15T13:00:00Z",
  },
  {
    id: 3,
    courseId: 1,
    title: "Marketing channels and campaigns",
    link: "https://example.com/marketing-3",
    order: 3,
    type: "recorded",
  },

  // Leadership (courseId 2)
  {
    id: 4,
    courseId: 2,
    title: "What is leadership?",
    link: "https://example.com/leadership-1",
    order: 1,
    type: "recorded",
  },
  {
    id: 5,
    courseId: 2,
    title: "Communication and feedback",
    link: "https://example.com/leadership-2",
    order: 2,
    type: "recorded",
  },
  {
    id: 6,
    courseId: 2,
    title: "Leading a team through change",
    link: "https://example.com/leadership-3",
    order: 3,
    type: "live",
    startsAt: "2026-12-16T09:00:00Z",
  },

  // Financial analysis (courseId 3)
  {
    id: 7,
    courseId: 3,
    title: "Reading a balance sheet",
    link: "https://example.com/finance-1",
    order: 1,
    type: "recorded",
  },
  {
    id: 8,
    courseId: 3,
    title: "Income statement and cash flow",
    link: "https://example.com/finance-2",
    order: 2,
    type: "recorded",
  },
  {
    id: 9,
    courseId: 3,
    title: "Key ratios and decision making",
    link: "https://example.com/finance-3",
    order: 3,
    type: "recorded",
  },
];

export const mockCourseTeachers: CourseTeacher[] = [
  { courseId: 1, teacherId: 3, isMain: true },
  { courseId: 2, teacherId: 3, isMain: false },
];
