const lessons = [
  { day: 1, lesson: "HTML Introduction", tools: "html, head, body", task: "Oddiy HTML sahifa", difficulty: "oson" },
  { day: 2, lesson: "Text Tags", tools: "h1-h6, p, br", task: "Matnli sahifa", difficulty: "oson" },
  { day: 3, lesson: "Links & Buttons", tools: "a, button", task: "Menu sahifa", difficulty: "oson" },
  { day: 4, lesson: "Images", tools: "img, alt", task: "Galereya", difficulty: "oson" },
  { day: 5, lesson: "Lists", tools: "ul, ol, li", task: "Navbar", difficulty: "oson" },

  { day: 6, lesson: "Block vs Inline", tools: "div, span", task: "Mini layout", difficulty: "orta" },
  { day: 7, lesson: "Tables", tools: "table, tr, td", task: "Jadval sahifa", difficulty: "orta" },
  { day: 8, lesson: "Forms Basics", tools: "input, label", task: "Login form", difficulty: "orta" },
  { day: 9, lesson: "Forms Advanced", tools: "textarea, select", task: "Register form", difficulty: "orta" },
  { day:10, lesson: "Media", tools: "video, audio", task: "Media sahifa", difficulty: "orta" },

  { day:11, lesson: "Semantic HTML", tools: "header, nav, main", task: "Landing page", difficulty: "qiyin" },
  { day:12, lesson: "Footer & SEO", tools: "footer, meta", task: "SEO sahifa", difficulty: "qiyin" },
  { day:13, lesson: "HTML Project Start", tools: "all tags", task: "Portfolio", difficulty: "qiyin" },
  { day:14, lesson: "Project Continue", tools: "layout", task: "Portfolio", difficulty: "qiyin" },
  { day:15, lesson: "Final Project", tools: "semantic + media", task: "Final portfolio", difficulty: "qiyin" }
];

const container = document.getElementById("lessons");
const search = document.getElementById("search");
const themeToggle = document.getElementById("theme-toggle");

function render(data) {
  container.innerHTML = "";
  data.forEach(l => {
    container.innerHTML += `
      <div class="card">
        <span class="day">📅 ${l.day}-kun</span>
        <h3>${l.lesson}</h3>
        <p><b>Tools:</b> ${l.tools}</p>
        <p><b>Topshiriq:</b> ${l.task}</p>
        <span class="badge ${l.difficulty}">${l.difficulty}</span>
      </div>
    `;
  });
}

render(lessons);

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
  const filtered = lessons.filter(l =>
    l.lesson.toLowerCase().includes(value)
  );
  render(filtered);
});

// DARK / LIGHT MODE
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if(document.body.classList.contains("dark")){
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
  }
});
