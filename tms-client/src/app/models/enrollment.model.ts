export interface Enrollment {
    id: string;
    studentId: number;
    courseId: string;
    courseName: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    enrolledAt: string; 
}