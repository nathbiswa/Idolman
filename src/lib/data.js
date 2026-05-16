
export const fetchCourse = async () => {
    const res = await fetch(`${process.env.PUBLIC_LOCAL_URL}/courses`)
    const data = await res.json();
    return data;
}


export const fetchFeaturedCourses = async () => {
    const res = await fetch(`${process.env.PUBLIC_LOCAL_URL}/featured`)
    const data = await res.json();
    return data;
}