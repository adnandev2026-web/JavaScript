const courses = [
  {
    name: "javaScript",
    price: 1000,
    rating: 4.57,
    isAvailable: false,
    languages: ["Malayalam", "Tamil"],
    mentor: { name: "subin", contact: "123-456-7890" },
  },
  {
    name: "CyberSecurity",
    price: 1500,
    rating: 4.76,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: { name: "sharath", contact: "987-654-3210" },
  },
  {
    name: "Node.js",
    price: 1200,
    rating: 4.18,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: { name: "Sonu", contact: "555-666-777" },
  },
  {
    name: "Web designing",
    price: 80,
    rating: 4.67,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: { name: "Sonu", contact: "444-555-666" },
  },
  {
    name: "100K Challenge",
    price: 110,
    rating: 4.86,
    isAvailable: true,
    languages: ["Malayalam", "Tamil"],
    mentor: { name: "Nikhil", contact: "333-444-555" },
  },
];


try{
  const user = `{
    "name":"niyas,
    "age":20,
    "languages":[]
}`
console.log(JSON.parse(user))
} catch(err){
  console.dir(err)
}



const formatName = (name) => name.charAt(0).toUpperCase() + name.slice(1);

function displayCourses(courses) {
  const courseContainer = document.getElementById("course-container");
  courseContainer.innerHTML = "";
  courses.forEach((course) => {
    const courseUI = `<div class="course-card">
            <h3>${formatName(course.name)}</h3>
            <p>Price: ${course.price}</p>
            <p>Rating: ${Math.round(course.rating * 10) / 10}</p>
            <p>Available Languages: ${course.languages}</p>
            <p>Instructor: ${formatName(course.mentor.name)}</p>
            <p>Contact: ${course.mentor.contact}</p>
        </div>`;
    courseContainer.innerHTML += courseUI;
  });
}

function findTopRatedCourse(courses) {
  const top = courses.reduce((topCourse, course) => {
    return topCourse.rating > course.rating ? topCourse : course;
  });
  return top;
}

function displayTopRatedCourse(arr) {
  const topRatedCourse = findTopRatedCourse(arr);
  const courseUI = `<div class="course-card">
            <h3>${formatName(topRatedCourse.name)}</h3>
            <p>Price: ${topRatedCourse.price}</p>
            <p>Rating: ${Math.round(topRatedCourse.rating * 10) / 10}</p>
            <p>Available Languages: ${topRatedCourse.languages}</p>
            <p>Instructor: ${formatName(topRatedCourse.mentor.name)}</p>
            <p>Contact: ${topRatedCourse.mentor.contact}</p>
        </div>`;
  console.log(topRatedCourse);
  const topCourseContainer = document.getElementById("top-course-container");
  topCourseContainer.innerHTML = courseUI;
}

const displayCourseCount = (courses) => {
  const countContainer = document.getElementById("course-count");
  countContainer.innerText = `${courses.length} courses`;
};
function getSearchResult(arr, query) {
  const result = arrfilter((item) => {
    return item.name.includes(query);
  });
  console.log(result);
  displayCourses(result);
  displayCourseCount(result);
}

function initPage() {
  displayCourseCount(courses);
  displayCourses(courses);
  displayTopRatedCourse(courses);
  const searchInput = document.querySelector("#search");
  searchInput.addEventListener("input", (event) => {
    getSearchResult(courses, event.target.value);
  });
}

initPage();
