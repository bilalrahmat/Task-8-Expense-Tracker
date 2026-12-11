
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const expenseCount = document.getElementById("expenseCount");
const clearBtn = document.getElementById("clearBtn");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Save expenses in browser storage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Calculate and display total
function updateSummary() {
    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    totalAmount.textContent = `Rs. ${total.toLocaleString("en-PK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;

    expenseCount.textContent =
        `${expenses.length} ${expenses.length === 1 ? "expense" : "expenses"} recorded`;
}

// Display expenses
function displayExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML =
            '<p class="empty-message">No expenses added yet.</p>';
    }

    expenses.forEach((expense) => {
        const item = document.createElement("div");
        item.className = "expense-item";

        const details = document.createElement("div");
        details.className = "expense-details";

        const name = document.createElement("h3");
        name.textContent = expense.name;

        const category = document.createElement("p");
        category.textContent =
            `${expense.category} • ${expense.date}`;

        details.appendChild(name);
        details.appendChild(category);

        const right = document.createElement("div");
        right.className = "expense-right";

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = `Rs. ${expense.amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.setAttribute("aria-label", `Delete ${expense.name}`);

        deleteButton.addEventListener("click", () => {
            deleteExpense(expense.id);
        });

        right.appendChild(amount);
        right.appendChild(deleteButton);

        item.appendChild(details);
        item.appendChild(right);

        expenseList.appendChild(item);
    });

    updateSummary();
}

// Add a new expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !category) {
        alert("Please enter valid expense details.");
        return;
    }

    const newExpense = {
        id: crypto.randomUUID(),
        name: name,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };

    expenses.unshift(newExpense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();
});

// Delete an individual expense
function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);

    saveExpenses();
    displayExpenses();
}

// Clear all expenses
clearBtn.addEventListener("click", function() {
    if (expenses.length === 0) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if (confirmDelete) {
        expenses = [];
        saveExpenses();
        displayExpenses();
    }
});

// Display saved expenses on page load
displayExpenses();
