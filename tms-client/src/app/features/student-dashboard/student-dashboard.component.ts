import { Component, signal, computed } from "@angular/core";
import { CourseCardComponent } from "../../ui/course-card/course-card";
import { Course } from "../../models/course.model";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: "./student-dashboard.component.html",
  styleUrl: "./student-dashboard.component.scss",
})
export class StudentDashboardComponent {
  studentName = signal("Liya Kebede");
  earnedCredits = signal(45);
  selectedCourse = signal<Course | null>(null);

  availableCourses = signal<Course[]>([{
    id: 1,
    title: "Introduction to Angular",
    code: "ANG-101",
    maxCapacity: 30,
    enrollmentCount: 25,
  },
{
    id: 2,
    title: "Advanced TypeScript",
    code: "TS-201",
    maxCapacity: 25,
    enrollmentCount: 20,
  },{
    id: 3,
    title: "Web Development with Node.js",
    code: "NODE-301",
    maxCapacity: 20,
    enrollmentCount: 15,
  },{
    id: 4,
    title: "Database Management Systems",
    code: "DB-401",
    maxCapacity: 35,
    enrollmentCount: 30,
  }
]);

  handleEnroll(course: Course){
    this.selectedCourse.set(course);
    console.log(`Enrolled in course: ${course.title}`);
  }
  graduationStatus = computed(() =>
    this.earnedCredits() >= 120 ? "Eligible for Graduation" : "In Progress"
  );

  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }
}