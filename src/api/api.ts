import {
  mockCourses,
  mockEnrollments,
  mockUsers,
  type MockUser,
  mockLectures,
  mockCourseTeachers,
} from "./mockData";
import type {
  AdminEnrollment,
  Course,
  EnrollmentStatus,
  MyCourse,
  NewCourseData,
  RegisterData,
  User,
  Lecture,
  Enrollment,
  NewLectureData,
  TeacherCourse,
} from "../types";

const FETCH_DELAY = 0;

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function nextId(list: { id: number }[]): number {
  const highest = Math.max(0, ...list.map((item) => item.id));
  return highest + 1;
}

export async function getCourses(): Promise<Course[]> {
  await delay(FETCH_DELAY);
  return mockCourses;
}

export async function getCourse(id: number): Promise<Course | undefined> {
  await delay(FETCH_DELAY);
  return mockCourses.find((course) => course.id === id);
}

export async function login(email: string, password: string): Promise<User> {
  await delay(300);
  const found = mockUsers.find(
    (u) => u.email === email && u.password === password,
  );

  if (!found) {
    throw new Error("Wrong email or password");
  }

  return {
    id: found.id,
    name: found.name,
    email: found.email,
    roles: found.roles,
  };
}

export async function register(data: RegisterData): Promise<User> {
  await delay(300);

  const emailExist = mockUsers.some(
    (user) => user.email.toLowerCase() === data.email.toLowerCase(),
  );

  if (emailExist) {
    throw new Error("Email already registered");
  }

  const newUser: MockUser = {
    id: nextId(mockUsers),
    name: data.name,
    email: data.email,
    roles: ["student"],
    password: data.password,
  };

  mockUsers.push(newUser);
  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    roles: newUser.roles,
  };
}

export async function getMyCourses(userId: number): Promise<MyCourse[]> {
  await delay(FETCH_DELAY);

  const enrollments = mockEnrollments.filter((e) => e.userId === userId);

  const result = enrollments
    .map((enrollment) => {
      const course = mockCourses.find((c) => c.id === enrollment.courseId);
      if (!course) {
        return null;
      }
      return { enrollmentId: enrollment.id, status: enrollment.status, course };
    })
    .filter((item) => item !== null);

  return result;
}

export async function getEnrollments(): Promise<AdminEnrollment[]> {
  await delay(FETCH_DELAY);

  return mockEnrollments
    .map((enrollment) => {
      const student = mockUsers.find((u) => u.id === enrollment.userId);
      const course = mockCourses.find((c) => c.id === enrollment.courseId);
      if (!student || !course) {
        return null;
      }
      return {
        enrollmentId: enrollment.id,
        studentName: student.name,
        courseTitle: course.title,
        status: enrollment.status,
      };
    })
    .filter((item) => item !== null);
}

export async function updateEnrollmentStatus(
  enrollmentId: number,
  status: EnrollmentStatus,
): Promise<void> {
  await delay(FETCH_DELAY);

  const enrollment = mockEnrollments.find((item) => item.id === enrollmentId);
  if (!enrollment) {
    throw new Error("Enrollment not found");
  }
  enrollment.status = status;
}

export async function createEnrollment(
  userId: number,
  courseId: number,
): Promise<void> {
  await delay(FETCH_DELAY);

  const course = mockCourses.find((item) => item.id === courseId);
  if (!course) {
    throw new Error("Course not found");
  }

  const existing = mockEnrollments.find(
    (i) => i.userId === userId && i.courseId === courseId,
  );
  if (existing) {
    throw new Error("You have already applied");
  }

  const newEnrollment: Enrollment = {
    id: nextId(mockEnrollments),
    userId: userId,
    courseId: courseId,
    status: "Pending",
  };
  mockEnrollments.push(newEnrollment);
}

export async function createCourse(data: NewCourseData, teacherId?: number): Promise<Course> {
  await delay(300);

  const codeExists = mockCourses.some(
    (course) => course.code.toLowerCase() === data.code.toLowerCase(),
  );

  if (codeExists) {
    throw new Error("Course code already exists");
  }

  const newCourse: Course = {
    id: nextId(mockCourses),
    code: data.code,
    title: data.title,
    description: data.description,
    duration: data.duration,
    durationUnit: data.durationUnit,
    price: data.price,
    imageUrl: data.imageUrl,
  };

  mockCourses.push(newCourse);

  if (teacherId !== undefined) {
    mockCourseTeachers.push({courseId: newCourse.id, teacherId: teacherId, isMain: true})
  }

  return newCourse;
}

export async function getLectures(courseId: number): Promise<Lecture[]> {
  await delay(FETCH_DELAY);
  const lectures = mockLectures
    .filter((l) => l.courseId === courseId)
    .sort((a, b) => a.order - b.order);
  return lectures;
}

export async function createLecture(data: NewLectureData): Promise<Lecture> {
  await delay(FETCH_DELAY);

  const course = mockCourses.find((item) => item.id === data.courseId);

  if (!course) {
    throw new Error("Course not found");
  }

  const courseLectures = mockLectures.filter(
    (lecture) => lecture.courseId === data.courseId,
  );

  const order = courseLectures.length + 1;

  const newLecture: Lecture = {
    id: nextId(mockLectures),
    order,
    ...data,
  };

  mockLectures.push(newLecture);

  return newLecture;
}

export async function getLecture(
  lectureId: number,
): Promise<Lecture | undefined> {
  await delay(FETCH_DELAY);
  return mockLectures.find((item) => item.id === lectureId);
}

export async function updateLecture(
  lectureId: number,
  data: NewLectureData,
): Promise<Lecture> {
  await delay(FETCH_DELAY);

  const lecture = mockLectures.find((l) => l.id === lectureId);
  if (!lecture) {
    throw new Error("Lecture not found");
  }

  lecture.title = data.title;
  lecture.link = data.link;
  lecture.type = data.type;
  lecture.startsAt = data.startsAt;

  return lecture;
}

export async function deleteLecture(lectureId: number): Promise<void> {
  await delay(FETCH_DELAY);

  const lecture_index = mockLectures.findIndex((item) => item.id === lectureId);

  if (lecture_index === -1) {
    throw new Error("Lecture not found");
  }

  const courseId = mockLectures[lecture_index].courseId;

  mockLectures.splice(lecture_index, 1);

  const courseLectures = mockLectures
    .filter((l) => l.courseId === courseId)
    .sort((a, b) => a.order - b.order);

  courseLectures.forEach((item, i) => {
    item.order = i + 1;
  });
}

export async function getTeacherCourses(teacherId: number): Promise <TeacherCourse[]> {
  await delay(FETCH_DELAY);

  const links = mockCourseTeachers.filter((l) => l.teacherId === teacherId);

  return links
    .map((link) => {
      const course = mockCourses.find((c) => c.id === link.courseId);
      if (!course) {
        return null;
      }
      return { course, isMain: link.isMain };
    })
    .filter((item) => item !== null);
}

export async function getTeacherCourseList(teacherId: number): Promise<Course[]>{
  const items = await getTeacherCourses(teacherId);
  return items.map((item) => item.course);
}
