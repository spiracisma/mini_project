document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const STORAGE_KEY = "pulseFitnessActivitiesV1";

  const demoActivities = [
    { id: "demo-1", name: "Morning walk", type: "walk", date: "Today · 08:30 AM", distance: 2.4, duration: 32, steps: 3100 },
    { id: "demo-2", name: "Easy run", type: "run", date: "Yesterday · 06:15 PM", distance: 3.1, duration: 21, steps: 3900 },
    { id: "demo-3", name: "Outdoor cycling", type: "cycle", date: "Monday · 05:40 PM", distance: 8.5, duration: 28, steps: 0 }
  ];

  let savedActivities = readActivities();
  let currentPeriod = "day";
  let activityChart;
  let heartChart;

  function readActivities() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }
  function saveActivities() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedActivities));
  }
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2400);
  }
  function formatNumber(value) {
    return Math.round(value).toLocaleString();
  }
  function setTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("pulseTheme", theme);
    const iconName = theme === "light" ? "moon" : "sun";
    $("#themeButton").innerHTML = `<i data-lucide="${iconName}"></i>`;
    if (window.lucide) lucide.createIcons();
    if (activityChart) updateChartTheme();
  }
  function updateChartTheme() {
    const styles = getComputedStyle(document.body);
    const muted = styles.getPropertyValue("--muted").trim();
    const grid = styles.getPropertyValue("--border").trim();
    [activityChart, heartChart].forEach(chart => {
      if (!chart) return;
      chart.options.scales.x.ticks.color = muted;
      chart.options.scales.y.ticks.color = muted;
      chart.options.scales.x.grid.color = grid;
      chart.options.scales.y.grid.color = grid;
      chart.update();
    });
  }

  const chartPeriods = {
    day: { labels: ["6 AM", "8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "6 PM"], values: [450, 1250, 2100, 950, 1450, 1100, 1242] },
    week: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [4200, 6500, 5800, 8200, 7100, 9500, 8542] },
    month: { labels: ["Week 1", "Week 2", "Week 3", "Week 4"], values: [38200, 44500, 41700, 52300] }
  };
  function makeCharts() {
    if (!window.Chart) {
      showToast("Charts could not load. Check your internet connection.");
      return;
    }
    Chart.defaults.font.family = '"DM Sans", sans-serif';
    Chart.defaults.color = "#8ea2b8";
    const activityContext = $("#activityChart").getContext("2d");
    const gradient = activityContext.createLinearGradient(0, 0, 0, 240);
    gradient.addColorStop(0, "rgba(39,212,195,.28)");
    gradient.addColorStop(1, "rgba(39,212,195,0)");
    activityChart = new Chart(activityContext, {
      type: "line",
      data: { labels: chartPeriods.week.labels, datasets: [{ label: "Steps", data: chartPeriods.week.values, borderColor: "#27d4c3", backgroundColor: gradient, fill: true, tension: .4, borderWidth: 2.5, pointRadius: 3, pointHoverRadius: 6, pointBackgroundColor: "#27d4c3" }] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { intersect: false, mode: "index" }, plugins: { legend: { display: false }, tooltip: { backgroundColor: "#0c1726", padding: 11, displayColors: false, callbacks: { label: item => `${formatNumber(item.raw)} steps` } } }, scales: { x: { grid: { display: false }, ticks: { color: "#8ea2b8", font: { size: 9 } } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(163,188,211,.09)" }, ticks: { color: "#8ea2b8", font: { size: 9 }, callback: value => value >= 1000 ? `${value / 1000}k` : value } } } }
    });
    heartChart = new Chart($("#heartChart"), {
      type: "line",
      data: { labels: ["6 AM", "8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "6 PM"], datasets: [{ data: [62, 68, 74, 71, 78, 72, 66], borderColor: "#4b9cf4", backgroundColor: "rgba(75,156,244,.10)", fill: true, tension: .4, borderWidth: 2, pointRadius: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: true } }, scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 4, font: { size: 8 } } }, y: { min: 50, max: 100, grid: { color: "rgba(163,188,211,.08)" }, ticks: { maxTicksLimit: 3, font: { size: 8 } } } } }
    });
    updateChartTheme();
  }
  function changePeriod(period) {
    currentPeriod = period;
    $$(".period-button").forEach(button => button.classList.toggle("active", button.dataset.period === period));
    const data = chartPeriods[period];
    activityChart.data.labels = data.labels;
    activityChart.data.datasets[0].data = data.values;
    activityChart.data.datasets[0].label = period === "day" ? "Steps by time" : "Steps";
    activityChart.update();
    const totals = { day: [8542, 6.2, 420, 65], week: [51242, 36.8, 2480, 390], month: [176700, 124.5, 8900, 1420] }[period];
    $("#stepsValue").innerHTML = `${formatNumber(totals[0])} <small>steps</small>`;
    $("#distanceValue").innerHTML = `${totals[1]} <small>km</small>`;
    $("#caloriesValue").innerHTML = `${formatNumber(totals[2])} <small>kcal</small>`;
    $("#activeValue").innerHTML = `${formatNumber(totals[3])} <small>min</small>`;
    const dailyPercent = Math.min(100, Math.round(totals[0] / (period === "day" ? 10000 : period === "week" ? 70000 : 300000) * 100));
    $("#stepsProgress").style.width = `${dailyPercent}%`;
    $("#stepsGoalText").textContent = `${dailyPercent}%`;
    $("#goalRing").style.background = `conic-gradient(var(--teal) 0 ${dailyPercent}%,var(--panel-2) ${dailyPercent}% 100%)`;
    $("#goalPercent").textContent = `${dailyPercent}%`;
    $("#goalSteps").textContent = formatNumber(totals[0]);
    $(".goal-footer span").textContent = period === "day" ? "Daily target" : period === "week" ? "Weekly target" : "Monthly target";
    $(".goal-footer strong").textContent = period === "day" ? "10,000 steps" : period === "week" ? "70,000 steps" : "300,000 steps";
  }
  function renderActivities() {
    const list = $("#activityList");
    const all = [...savedActivities].reverse();
    if (!all.length) {
      list.innerHTML = '<p class="empty-state">No personal activities yet. Add your first activity.</p>';
      return;
    }
    const iconMap = { walk: "footprints", run: "person-standing", cycle: "bike", other: "activity" };
    list.innerHTML = all.slice(0, 6).map(item => `
      <div class="activity-row">
        <span class="activity-type ${item.type}"><i data-lucide="${iconMap[item.type] || "activity"}"></i></span>
        <div class="activity-info"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.date || "Just added")}</small></div>
        <div class="activity-stat"><strong>${Number(item.distance).toFixed(1)} km</strong><small>${formatNumber(item.duration)} min</small></div>
      </div>`).join("");
    if (window.lucide) lucide.createIcons();
  }
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  }
  function openModal() {
    $("#activityModal").classList.add("open");
    $("#activityModal").setAttribute("aria-hidden", "false");
    $('input[name="name"]').focus();
  }
  function closeModal() {
    $("#activityModal").classList.remove("open");
    $("#activityModal").setAttribute("aria-hidden", "true");
  }

  $("#activityForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const activity = {
      id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()),
      name: form.get("name").trim(),
      type: form.get("type"),
      duration: Number(form.get("duration")),
      distance: Number(form.get("distance")),
      steps: Number(form.get("steps") || 0),
      date: new Date().toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" })
    };
    if (!activity.name || activity.duration <= 0 || activity.distance < 0) return;
    savedActivities.push(activity);
    saveActivities();
    renderActivities();
    event.currentTarget.reset();
    closeModal();
    showToast("Activity saved in this browser.");
  });
  $("#addActivityTop").addEventListener("click", openModal);
  $("#closeModal").addEventListener("click", closeModal);
  $("#activityModal").addEventListener("click", event => { if (event.target === $("#activityModal")) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
  $$(".period-button").forEach(button => button.addEventListener("click", () => changePeriod(button.dataset.period)));
  $("#themeButton").addEventListener("click", () => setTheme(document.body.classList.contains("light-theme") ? "dark" : "light"));
  $("#themeSideButton").addEventListener("click", () => setTheme(document.body.classList.contains("light-theme") ? "dark" : "light"));
  $("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $$(".nav-link[href^='#']").forEach(link => link.addEventListener("click", () => $("#sidebar").classList.remove("open")));
  $("#viewAllActivities").addEventListener("click", () => showToast("Showing your six most recent activities."));
  $("#todayLabel").textContent = new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });

  const savedTheme = localStorage.getItem("pulseTheme") || "dark";
  setTheme(savedTheme);
  if (window.lucide) lucide.createIcons();
  makeCharts();
  renderActivities();
});
