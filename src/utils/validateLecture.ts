import type { NewLectureData } from "../types";

export function validateLecture(data: NewLectureData) {
  const errors: Record<string, string> = {};

  if (!data.title.trim()) {
    errors.title = "Title is required";
  }

  if (!data.link.trim()) {
    errors.link = "Link is required";
  } else if (!data.link.trim().startsWith("https://")) {
    errors.link = "Link must start with https://";
  }

  if (data.type === "live" && !data.startsAt) {
    errors.startsAt = "Date and time are required for live lectures";
  }

  return errors;
}
