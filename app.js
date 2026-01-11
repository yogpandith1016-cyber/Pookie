const content = document.getElementById("content");

function openSection(section) {
  if (section === "chores") {
    content.innerHTML = `<div class="card">
      <h3>🏠 Chores</h3>
      <label><input type="checkbox"> Cooking</label><br>
      <label><input type="checkbox"> Laundry</label><br>
      <label><input type="checkbox"> Groceries</label>
    </div>`;
  }

  if (section === "habits") {
    content.innerHTML = `<div class="card">
      <h3>🌱 Habits</h3>
      <label><input type="checkbox"> Drink water</label><br>
      <label><input type="checkbox"> Walk / Move</label><br>
      <label><input type="checkbox"> Quiet time</label>
    </div>`;
  }

  if (section === "dates") {
    content.innerHTML = `<div class="card">
      <h3>❤️ Date Night</h3>
      <p>Tea + talk counts.</p>
    </div>`;
  }

  if (section === "summary") {
    content.innerHTML = `<div class="card">
      <h3>📊 Summary</h3>
      <p>This week felt steady.</p>
    </div>`;
  }
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
