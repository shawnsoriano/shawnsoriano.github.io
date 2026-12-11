const grid = document.getElementById("task-grid");
const count = document.getElementById("task-count");
document.getElementById("year").textContent = new Date().getFullYear();

function renderTasks() {
  count.textContent = String(labTasks.length).padStart(2, "0");
  grid.innerHTML = labTasks.map((task, index) => `
    <article class="task-card">
      <div class="task-top">
        <span class="world-number">${task.world}</span>
        <span class="status">PDF READY ✓</span>
      </div>
      <div class="task-body">
        <div class="task-icon" aria-hidden="true">${["🧱","🧮","🎓","🔁"][index % 4]}</div>
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <div class="task-meta">✦ ${task.topic}</div>
        <a class="view-task" href="${task.pdf}" target="_blank" rel="noopener">
          <span>▶</span> VIEW LAB TASK <span class="arrow">↗</span>
        </a>
      </div>
    </article>
  `).join("");
}
renderTasks();