const api_url = "https://itdrills.com/api/v1/courses";


export async function getCourses() {
    const response = await fetch(`${api_url}`)
    if(!response.ok) {
        throw new Error("fetching data was unsuccessful")
    }
    const result = await response.json()
    return result.data || []
}

export async function getSingleCourse(slug) {
    const response = await fetch(`${api_url}/${slug}`)
    if(!response.ok) {
        throw new Error("data not found")
    }
    const result = await response.json()

    return result.data || {}
}

export function getText(value) {
    if(!value) {
        throw new Error("value is defined")
    }
    if(typeof value === "string") {
        return value
    }

    return value.en || value.de || ""
}