import React from 'react'
import { getCourses } from '@/lib/courses'
import CourseCard from '@/components/courseCard';

export default async function Courses() {
  const courses = await getCourses();
  console.log(courses)
  return (
    <div>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
    </div>
  )
}
