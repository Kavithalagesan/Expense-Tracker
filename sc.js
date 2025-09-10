let balance = 0;

function addExpense() {
  const text = document.getElementById("text").value;
  const amount = parseInt(document.getElementById("amount").value);

  if (text === "" || isNaN(amount)) {
    alert("Please enter valid details!");
    return;
  }

  balance -= amount;
  document.getElementById("balance").textContent = "₹" + balance;

  const li = document.createElement("li");
  li.textContent = `${text}: -₹${amount}`;
  document.getElementById("list").appendChild(li);

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";
}
