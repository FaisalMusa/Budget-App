let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const list = document.getElementById("transaction-list");
const balanceEl = document.getElementById("balance");
const form = document.getElementById("transaction-form");

function save() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateBalance() {
  let income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  let expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  balanceEl.textContent = "₦" + (income - expense).toLocaleString();
}

function render() {
  list.innerHTML = "";
  transactions.forEach((t, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span>${t.title} (${t.type})</span>
      <span>₦${t.amount}</span>
      <button onclick="deleteItem(${index})">X</button>
    `;
    list.appendChild(li);
  });

  updateBalance();
  drawChart();
}

function deleteItem(i) {
  transactions.splice(i, 1);
  save();
  render();
}

form.addEventListener("submit", e => {
  e.preventDefault();

  let newTransaction = {
    title: document.getElementById("title").value,
    amount: Number(document.getElementById("amount").value),
    type: document.getElementById("type").value
  };

  transactions.push(newTransaction);
  save();
  render();
  form.reset();
});

// Chart
function drawChart() {
  let ctx = document.getElementById("chart").getContext("2d");

  let categories = ["Income", "Expense"];
  let values = [
    transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0),
    transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0)
  ];

  if (window.barChart) window.barChart.destroy();

  window.barChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: categories,
      datasets: [{
        data: values,
        backgroundColor: ["#4caf50", "#f44336"]
      }]
    }
  });
}

render();