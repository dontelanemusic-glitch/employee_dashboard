
let currentFilter = 'weekly';
let isAdmin = false;

async function fetchData() {
  const res = await fetch('/api/fetchData');
  const data = await res.json();
  renderChart(data);
  renderTop3(data);
}

function renderChart(data) {
  const ctx = document.getElementById('progressChart').getContext('2d');
  const labels = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי'];
  const totals = labels.map(day => data.reduce((sum, emp) => sum + (emp[day] || 0), 0));

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'סה״כ שורות ביום',
        data: totals,
        backgroundColor: '#4e79a7'
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'סכימת שורות לפי יום' }
      }
    }
  });
}

function renderTop3(data) {
  const totals = data.map(emp => ({ name: emp.name, total: Object.values(emp).slice(1).reduce((a,b)=>a+b,0) }));
  const top3 = totals.sort((a,b)=>b.total - a.total).slice(0,3);
  const list = document.getElementById('top3List');
  list.innerHTML = '';
  top3.forEach(emp => {
    const li = document.createElement('li');
    li.textContent = emp.name + ' - ' + emp.total + ' שורות';
    list.appendChild(li);
  });
}

function setFilter(filter) {
  currentFilter = filter;
  fetchData();
}

function filterGroup(group) {
  console.log('פילטור קבוצה:', group);
}

async function summarizeMonth() {
  if (!isAdmin) return alert('רק מנהלים יכולים לבצע פעולה זו.');
  await fetch('/api/summarizeMonth', { method: 'POST' });
  alert('החודש סוכם בהצלחה!');
  fetchData();
}

function login() {
  const pass = document.getElementById('adminPass').value;
  if (pass === 'admin123') {
    isAdmin = true;
    alert('נכנסת כמנהל');
  } else {
    alert('סיסמה שגויה');
  }
}

fetchData();
