export type DurationUnit = "hours" | "weeks";

export type Course = {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    duration: number;
    durationUnit: DurationUnit;
    price: number;
    code: string;
    paymentUrl?: string;
}

export type Role = 
    "student" | "teacher" | "admin";


export type User = {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

export type RegisterData = {
  name: string;
  email: string;
  dateOfBirth: string;
  phoneNumber: string; 
  country: string;
  password: string;
};

export type EnrollmentStatus =
    "Pending" | "Confirmed" | "Rejected" | "Completed";

export type Enrollment = {
  id: number;
  userId: number;
  courseId: number;
  status: EnrollmentStatus;
};

export type MyCourse = {
    enrollmentId: number;
    status: EnrollmentStatus;
    course: Course;
};

export type AdminEnrollment = {
    enrollmentId: number;
    studentName: string;
    courseTitle: string;
    status: EnrollmentStatus;
};

export type NewCourseData = {
    code: string;
    title: string;
    description: string;
    duration: number;
    durationUnit: DurationUnit;
    price: number;
    imageUrl: string;
};

export type LectureType = "live" | "recorded";

export type Lecture = {
  id: number;
  courseId: number;
  title: string;
  link: string;
  order: number; //order in the course
  type: LectureType;
  startsAt?: string; // ISO time in UTC, only for live lectures
};

export type NewLectureData = {
    courseId: number;
    title: string;
    link: string;
    type: LectureType;
    startsAt?: string;
};

export type CourseTeacher = {
    courseId: number;
    teacherId: number;
    isMain: boolean;
};

export type TeacherCourse = {
    course: Course;
    isMain: boolean;
};


