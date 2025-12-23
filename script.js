let total = 0;

function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = document.getElementById("expenseAmount").value;

    if (name === "" || amount === "") {
        alert("Please enter both fields!");
        return;
    }

    amount = Number(amount);
    total += amount;

    let list = document.getElementById("expenseList");
    let item = document.createElement("li");

    item.innerHTML = `${name} - ₹${amount}
        <button class="delete-btn" onclick="deleteExpense(this, ${amount})">X</button>`;

    list.appendChild(item);

    document.getElementById("totalAmount").innerText = total;
    
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function deleteExpense(button, amount) {
    total -= amount;
    document.getElementById("totalAmount").innerText = total;

    button.parentElement.remove();
}
