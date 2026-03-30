if (window.location.pathname.includes("dashboard.html")) {
  const studentId = localStorage.getItem("studentId");

  if (!studentId) {
    alert("Please login first ❌");
    window.location.href = "login.html";
  }
}

const form = document.getElementById("registerForm");

if (form) {
  form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (name.length < 3) {
      alert("Name must be at least 3 characters");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/students/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registered successfully ✅");
        window.location.href = "login.html";
      } else {
        alert(data.error || "Registration failed");
      }

    } catch (err) {
      alert("Server error ❌");
      console.error(err);
    }
  });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    try {
      const res = await fetch("http://localhost:5000/api/students/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Login successful ✅");

        // store logged-in user
        localStorage.setItem("studentId", data._id);

        window.location.href = "dashboard.html";
      } else {
        alert(data.error || "Invalid credentials ❌");
      }

    } catch (err) {
      alert("Server error ❌");
      console.error(err);
    }
  });
}

const courseList = document.getElementById("courseList");

if (courseList) {

  fetch("http://localhost:5000/api/courses")
    .then(res => res.json())
    .then(courses => {

      courses.forEach(course => {
        const div = document.createElement("div");
        div.className = "course-card";

        div.innerHTML = `
          <h3>${course.title}</h3>
          <p>${course.description || "No description"}</p>
          <button onclick="enrollCourse('${course._id}')">Enroll</button>
        `;

        courseList.appendChild(div);
      });

    })
    .catch(err => console.error(err));
}

// enroll function
async function enrollCourse(courseId) {

  const studentId = localStorage.getItem("studentId");

  if (!studentId) {
    alert("Please login first ❌");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/enroll", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ studentId, courseId })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Enrolled successfully ✅");
    } else {
      alert(data.error || "Already enrolled ⚠️");
    }

  } catch (err) {
    alert("Server error ❌");
    console.error(err);
  }
}

function logout() {
  localStorage.removeItem("studentId");
  alert("Logged out 👋");
  window.location.href = "login.html";
}