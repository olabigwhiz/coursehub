const courseImages = {
    security: "/security.jpg",
    kubernetes: "/kubernetes.jpg",
    ai: "/ai.jpg",
    fundamentals: "/fundamentals.jpg",
    default: "/default.jpg"
}

export function getCourseImages(course) {
    const category = course.category.toLowerCase()
    return courseImages[category] || courseImages.default
}