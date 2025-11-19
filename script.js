const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Remove any previous total row if present
  const existingTotal = document.getElementById("totalRow");
  if (existingTotal) {
    existingTotal.remove();
  }

  // Grab all price cells and sum their numeric values
  const priceCells = document.querySelectorAll(".price");
  let total = 0;
  priceCells.forEach(cell => {
    const num = Number(cell.textContent.trim());
    if (!isNaN(num)) total += num;
  });

  // Create a new row and append it to the table
  const tr = document.createElement("tr");
  tr.id = "totalRow";
  tr.innerHTML = <td><strong>Total</strong></td><td><strong>${total}</strong></td>;

  // Append to the first table on the page
  const table = document.querySelector("table");
  if (table) {
    table.appendChild(tr);
  } else {
    // fallback: show an alert if no table found
    alert("No table found to append the total.");
  }
};

getSumBtn.addEventListener("click", getSum);
  


