import { Temporal } from "@js-temporal/polyfill";

export interface Course {
    readonly id: string;
    title: string;
    capacity: number;
    startDate?: Temporal.PlainDate;
}

//EXERCISE 5 PART B: Course Lifecycle (State Machine Union)

export type CourseStatus =
|{status: "DRAFT"; createdAt: Temporal.Instant; createdBy: string}
|{status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string}
|{status: "ACTIVE"; enrolledCount: number; startDate: Temporal.PlainDate}
|{status: "ARCHIVED"; archivedAt: Temporal.Instant; finalEnrollmentCount: number}
|{status: "CANCELLED"; cancelledAt: Temporal.Instant; reason: string;}

export function describeCourse(course: CourseStatus): string{
    switch(course.status){
        case "DRAFT":
            return `Course is drafted by ${course.createdBy}`
        case "PUBLISHED":
            return `Course published on ${course.publishedAt}`
        case "ACTIVE":
            return `Course is active with ${course.enrolledCount} students enrolled`
        case "ARCHIVED":
            return `Course archived on ${course.archivedAt}`
        case "CANCELLED":
            return `Course cancelled for ${course.reason}`
        default: {
            const _check: never = course;
            throw new Error(`Unhandled course status: ${JSON.stringify(_check)}`);
        }
    }
}