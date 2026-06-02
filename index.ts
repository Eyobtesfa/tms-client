import { Temporal } from "@js-temporal/polyfill";
import { Student } from "./models/student.model";

const student: Student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: Temporal.Now.instant(),
};

student.id = "STU-002"; // This will cause a TypeScript error because 'id' is readonly
console.log(student.gpa.toFixed(2)); // This will safely access 'gpa' and print it if it exists, otherwise it will print 'undefined'
console.log(student.gpa?.toFixed(2) ?? "Not Assigned Yet")