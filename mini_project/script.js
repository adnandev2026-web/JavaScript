const courses = [
    {
    name: "javaScript",
    price: 1000,
    rating: 4.57,
    isAvailable: false,
    languages: ["Malayalam", "Tamil"],
    mentor: {name: "subin", contact: "123-456-7890"}
    },
    {
    name: "CyberSecurity",
    price: 1500,
    rating: 4.76,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: {name: "sharath", contact: "987-654-3210"}
    },
    {
    name: "Node.js",
    price: 1200,
    rating: 4.18,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: {name: "Sonu", contact: "555-666-777"}
    },
    {
    name: "Web designing",
    price: 80,
    rating: 4.67,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: {name: "Sonu", contact: "444-555-666"}
    },
    {
    name: "100K Challenge",
    price: 110,
    rating: 4.86,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: {name: "Nikhil", contact: "333-444-555"}
    },
];

const formatName = name => name.charAt(0).toUpperCase() + name.slice(1)

function displayCourses(courses){
    const courseContainer = document.getElementById("course-container")
    courses.forEach((course) => {
        const courseUI = `<div class="course-card">
            <h3>${formatName(course.name)}</h3>
            <p>Price: ${course.price}</p>
            <p>Rating: ${Math.round(course.rating*10)/10}</p>
            <p>Available Languages: ${course.languages}</p>
            <p>Instructor: ${formatName(course.mentor.name)}</p>
            <p>Contact: ${course.mentor.contact}</p>
        </div>`;
        courseContainer.innerHTML = courseContainer.innerHTML + courseUI
    })
    
}
displayCourses(courses)