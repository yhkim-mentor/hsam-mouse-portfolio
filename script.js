function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function renderPortfolio(data) {
  setText("project-title", data.projectTitle);
  setText("subtitle", data.subtitle);
  setText("student-name", data.studentName);
  setText("background", data.background);
  setText("level", data.level);
  setText("format", data.format);
  setText("rationale", data.rationale);
  setText("time-plan", data.timePlan);
  setText("platform", data.platform);
  setText("deliverable", data.deliverable);

  const total = data.sessions.length;
  const completed = data.completedSessions || 0;
  setText("completed-count", completed);
  setText("total-count", total);

  const tabs = document.getElementById("session-tabs");
  const list = document.getElementById("progress-list");

  // Level summary
  const levelContainer = document.getElementById("level-summary");
  if (levelContainer && data.levels) {
    levelContainer.innerHTML = "";
    data.levels.forEach(level => {
      const card = document.createElement("div");
      card.className = "level-card";
      card.innerHTML = `
        <div class="level-card-header">
          <span class="level-badge">${level.name}</span>
          <span class="level-sessions">${level.sessions}</span>
        </div>
        <h3>${level.title}</h3>
        <p>${level.summary}</p>
      `;
      levelContainer.appendChild(card);
    });
  }

  // Progress bar
  const pct = total > 0 ? (completed / total) * 100 : 0;
  const barFill = document.getElementById("progress-bar-fill");
  if (barFill) barFill.style.width = pct + "%";
  setText("completed-count2", completed);
  setText("total-count2", total);

  tabs.innerHTML = "";
  list.innerHTML = "";

  // Overview tab
  const overviewTab = document.createElement("div");
  overviewTab.className = "tab active";
  overviewTab.textContent = "Overview";
  overviewTab.addEventListener("click", () => {
    document.querySelector(".hero").scrollIntoView({ behavior: "smooth" });
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    overviewTab.classList.add("active");
  });
  tabs.appendChild(overviewTab);

  data.sessions.forEach((session, index) => {
    const no = index + 1;
    const isDone = no <= completed;

    const tab = document.createElement("div");
    tab.className = `tab ${isDone ? "done" : ""}`;
    tab.textContent = `${no}`;
    tab.title = session.title;
    tab.addEventListener("click", () => {
      const target = document.getElementById(`session-${no}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
    });
    tabs.appendChild(tab);

    const item = document.createElement("article");
    item.id = `session-${no}`;
    item.className = "progress-item";

    const detailsHtml = session.details && session.details.length
      ? `<ul class="session-details">${session.details.map(d => `<li>${d}</li>`).join("")}</ul>`
      : "";

    const phaseLabel = session.phase || "";

    item.innerHTML = `
      <div class="session-header" onclick="this.parentElement.classList.toggle('expanded')">
        <div class="session-no">Session ${no}</div>
        <div class="session-info">
          <h3>${session.title}</h3>
          <p>${session.description}</p>
        </div>
        <div class="session-meta">
          ${phaseLabel ? `<span class="phase-label">${phaseLabel}</span>` : ""}
          <span class="badge ${isDone ? "done" : ""}">${isDone ? "Done" : "Planned"}</span>
        </div>
        <span class="expand-icon">▼</span>
      </div>
      <div class="session-body">
        ${detailsHtml}
      </div>
    `;
    list.appendChild(item);
  });
}

renderPortfolio(PORTFOLIO_DATA);
