import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent, parseStudent } from "./models/student.model";


const student: Student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: Temporal.Now.instant(),
};

function processStudent(raw: unknown){
    if (isStudent(raw)){
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not Assigned Yet";
        console.log(`Student ${raw.name} has a GPA of ${gpaDisplay}`);
    }else{
        console.log("Invalid student data provided.");
    }
}

console.log("EXERCISE 2")
console.log(student.gpa?.toFixed(2) ?? "Not Assigned Yet")
console.log("EXERCISE 3")
processStudent({id: "STU-002", name: "John Doe", gpa: 3.75});
processStudent(42);
console.log("EXERCISE 3 PART B")
console.log(parseStudent({id: "STU-003", name: "Alice Smith"}));
try{
    parseStudent({id: 42, name: "Test"});
} catch (error) {
    if(error instanceof TypeError){
        console.error(`Type error while parsing student: ${error.message}`);
    }
    
}

//student.id = "STU-002"; // This will cause a TypeScript error because 'id' is readonly
//console.log(student.gpa.toFixed(2)); // This will safely access 'gpa' and print it if it exists, otherwise it will print 'undefined'


// EXERCISE 4:   Assessment Types (Discriminated Unions)

import { AssessmentItem, calculateGrade } from "./models/assessment.model";
import { describeEnrollment, EnrollmentStatus } from "./models/enrollment.model";
import { CourseStatus, describeCourse } from "./models/course.model";

const quiz: AssessmentItem = {
    id: "QZ-001",
    kind: "Quiz",
    title: "TypeScript Basics",
    correctAnswers: 8,
    totalQuestions: 10,
};

const lab: AssessmentItem = {
    id: "LAB-001",
    kind: "LabAssignment",
    title: "TypeScript Project",
    functionalityScore: 85,
    codeQualityScore: 90,
};

console.log(`Quiz grade: ${calculateGrade(quiz)}%`);
console.log(`Lab Assignment grade: ${calculateGrade(lab)}%`);

//quiz.id = "QZ-002"; // This will cause a TypeScript error because 'id' is readonly

//EXERCISE 5:  Enrollment Lifecycle (State Machine Union)

const pending: EnrollmentStatus = {
    status: "PENDING",
    requestedAt: Temporal.Now.instant(),
    studentId: "STU-001",
    courseId: "CS101",
};
console.log(describeEnrollment(pending));

//EXERCISE 5 PART B: Course Lifecycle (State Machine Union)

const webDev: CourseStatus = {
    status: "ACTIVE",
    enrolledCount: 25,
    startDate: Temporal.PlainDate.from("2024-09-01"),
};
console.log(describeCourse(webDev));
