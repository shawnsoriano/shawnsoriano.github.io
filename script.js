const grid = document.getElementById("task-grid");
const count = document.getElementById("task-count");
document.getElementById("year").textContent = new Date().getFullYear();

function safeLink(url) {
  return url && url !== "#" ? url : "";
}
function renderTasks(filter = "all") {
  const visible = labTasks.filter(task => filter === "all" || task.status === filter);
  count.textContent = String(labTasks.length).padStart(2, "0");
  if (!visible.length) {
    grid.innerHTML = '<div class="empty">No quests in this category yet. Check back soon!</div>';
    return;
  }
  grid.innerHTML = visible.map(task => {
    const isDone = task.status === "completed";
    const code = safeLink(task.code);
    const demo = safeLink(task.demo);
    return `
      <article class="task-card">
        <div class="task-top"><span class="world-number">${task.world}</span>
          <span class="status ${isDone ? "" : "progress"}">${isDone ? "CLEARED ✓" : "IN PROGRESS"}</span>
        </div>
        <div class="task-body">
          <h3>${task.title}</h3>
          <p>${task.description}</p>
          <div class="task-meta">✦ ${task.topic}</div>
          <div class="task-links">
            ${code ? `<a href="${code}" target="_blank" rel="noopener">SOURCE CODE ↗</a>` : ""}
            ${demo ? `<a href="${demo}" target="_blank" rel="noopener">VIEW DEMO ↗</a>` : ""}
          </div>
        </div>
      </article>`;
  }).join("");
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderTasks(button.dataset.filter);
  });
});
renderTasks();