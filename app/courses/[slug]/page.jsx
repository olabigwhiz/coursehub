import { getCourseImages } from '@/lib/courseImages'
import { getSingleCourse, getText } from '@/lib/courses'
import Image from 'next/image'
import React from 'react'

export default async function CourseDetails({ params }) {
  const {slug} = await params
  const course = await getSingleCourse(slug)
  const title = getText(course.title)
  const description = getText(course.description || course.subtitle || "Exploring new technologies with course hub")
  const outcomes = getText(course.outcome || "You are going to become an expert in this field")

  if(!course) {
    throw new Error("course not found")
  }
  const image = getCourseImages(course)
  return (
    <div>
        <Image src={image} alt={title} width={300} height={300} />
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
  )
}
