import { Temporal } from "@js-temporal/polyfill";

export interface EnrollmentRecord{
    readonly studentId: string;
    readonly courseCode: string;
    enrolledAt: Temporal.Instant;
}

//EXERCISE 5:  Enrollment Lifecycle (State Machine Union)
export type EnrollmentStatus =
|{status: "PENDING"; requestedAt: Temporal.Instant; studentId: string; courseId: string;}
|{status: "APPROVED"; approvedBy: string; approvedAt: Temporal.Instant}
|{status: "ACTIVE"; startDate: Temporal.PlainDate; currentGrade?: number}
|{status: "COMPLETED"; finalGrade: number; completedAt: Temporal.Instant}
|{status: "DROPPED"; droppedAt: Temporal.Instant; reason: string;}


export function describeEnrollment(enrollment: EnrollmentStatus): string{
    switch(enrollment.status){
        case "PENDING":
            return `Awaiting approval since ${enrollment.requestedAt}`;
        case "APPROVED":
            return `Approved by ${enrollment.approvedBy}`;
        case "ACTIVE":
            return enrollment.currentGrade !== undefined
                ? `In progress with current grade ${enrollment.currentGrade}`
                : `In progress with no grade assigned yet`;
        case "COMPLETED":
            return `Completed with final grade ${enrollment.finalGrade}`;
        case "DROPPED":
            return `Dropped on ${enrollment.droppedAt} due to ${enrollment.reason}`;
        default: {
            const _check: never = enrollment;
            throw new Error(`Unhandled enrollment status: ${JSON.stringify(_check)}`);
        }
    }
}