// sliding window
const services = document.getElementById("services");
const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

const scrollAmount = 150;

scrollLeftBtn.addEventListener("click", () => {
    services.scrollBy({
    left: -scrollAmount,
    behavior: "smooth"
    });
});

scrollRightBtn.addEventListener("click", () => {
    services.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
    });
});

//task tabs
/* DATA */
const tasks = [
  { date: '2023-01-15', title: 'بناء الموقع الداخلي للوزارة', status: 'مهمة منجزة', color: 'green' },
  { date: '2023-01-15', title: 'بناء الموقع الداخلي للوزارة', status: 'مهمة عادية', color: 'orange' },
  { date: '2023-01-15', title: 'بناء الموقع الداخلي للوزارة', status: 'مهمة عاجلة', color: 'red' },
  { date: '2023-01-15', title: 'بناء الموقع الداخلي للوزارة', status: 'مهمة منجزة', color: 'green' },
];

let currentTab = 'new';
let selectedDate = '2023-01-15';
let currentMonth = 0; // January
let currentYear = 2023;

/* TABS */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentTab = tab.dataset.tab;
    renderTasks();
  });
});

/* TASKS */
function renderTasks() {
  const container = document.getElementById('tasksList');
  container.innerHTML = '';

  const filtered = tasks.filter(t =>
    t.date === selectedDate
  );

  if (!filtered.length) {
    container.innerHTML = '<p style="color:#999;font-size:13px">لا توجد مهام</p>';
    return;
  }

  filtered.forEach(task => {
    container.innerHTML += `
      <div class="task-row">
        <div class="dot ${task.color}"></div>
        <div>${task.title}</div>
        <div style="color:${task.color}">${task.status}</div>
        <div>${task.date}</div>
        <div class="task-status">جاري العمل</div>
      </div>
    `;
  });
}

/* CALENDAR */
function renderCalendar() {
  const daysContainer = document.getElementById('calendarDays');
  const monthTitle = document.getElementById('monthTitle');
  daysContainer.innerHTML = '';

  const monthNames = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  monthTitle.textContent = `${monthNames[currentMonth]} ${currentYear}`;

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += `<div class="muted"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${currentYear}-01-${String(day).padStart(2,'0')}`;
    const active = dateStr === selectedDate ? 'active' : '';

    daysContainer.innerHTML += `
      <div class="${active}" onclick="selectDate('${dateStr}')">${day}</div>
    `;
  }
}

function selectDate(date) {
  selectedDate = date;
  renderCalendar();
  renderTasks();
}

/* MONTH NAV */
document.getElementById('prevMonth').onclick = () => {
  currentMonth--;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  renderCalendar();
};

document.getElementById('nextMonth').onclick = () => {
  currentMonth++;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  renderCalendar();
};

/* INIT */
renderCalendar();
renderTasks();