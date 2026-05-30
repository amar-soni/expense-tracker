const API_URL = "https://expense-tracker-2c0x.onrender.com/Expenses";

async function fetchExpenses() {
  const response = await fetch(API_URL);
  const expenses = await response.json();

  const expenseList = document.getElementById("expenseList");
  expenseList.innerHTML = "";

  let income = 0;
  let expense = 0;

  expenses.forEach(item => {

    if (item.type === "Income") {
      income += item.amount;
    } else {
      expense += item.amount;
    }

    const card = document.createElement("div");
    card.className = "expense-card-item";

    card.innerHTML = `
      <div class="expense-info">
        <h3>${item.title}</h3>
        <p>${item.type} • ₹${item.amount}</p>
      </div>

      <button class="delete-btn" onclick="deleteExpense('${item._id}')">
        Delete
      </button>
    `;

    expenseList.appendChild(card);
  });

  document.getElementById("income").innerText = `₹${income}`;
  document.getElementById("expense").innerText = `₹${expense}`;
  document.getElementById("balance").innerText = `₹${income - expense}`;
}

async function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const type = document.getElementById("type").value;

  if (!title || !amount) {
    return alert("Please fill all fields");
  }

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title,
      amount,
      type
    })
  });

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";

  fetchExpenses();
}

async function deleteExpense(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  fetchExpenses();
}

fetchExpenses();
