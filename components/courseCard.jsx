"use client"


import { getCourseImages } from "@/lib/courseImages"
import { getText } from "@/lib/courses"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function CourseCard({ course }) {
  const router = useRouter()
  const title = getText(course.title)
  const description = getText(course.description || course.subtitle || "Exploring new technologies with course hub")
  const outcomes = getText(course.outcome || "You are going to become an expert in this field")
  const image = getCourseImages(course)

  return (
    <div>
      <Image src={image} alt={title} width={200} height={200} />
      <h3>{title}</h3>
      <p>$2500</p>
      <p>{description}</p>
      <p>{course.training_days}</p>
      <button onClick={() => router.push(`/courses/${course.id}`)}>View Course Details</button>
    </div>
  )
}
