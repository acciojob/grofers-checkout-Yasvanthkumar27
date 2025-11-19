const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // find the table (first table on page)
  const table = document.querySelector("table");
  if (!table) return;

  // remove any previously added total row (keeps tests idempotent)
  const existing = document.getElementById("totalRow");
  if (existing) existing.remove();

  // sum numeric values from .price cells
  const priceCells = table.querySelectorAll(".price");
  let total = 0;
  priceCells.forEach(cell => {
    // trim and parse number; ignore non-numeric safely
    const text = cell.textContent.trim();
    const num = Number(text);
    if (!isNaN(num)) total += num;
  });

  // create a new row using createElement and textContent (no HTML strings)
  const tr = document.createElement("tr");
  tr.id = "totalRow";

  const tdLabel = document.createElement("td");
  tdLabel.textContent = "Total";

  const tdValue = document.createElement("td");
  tdValue.textContent = total;

  tr.appendChild(tdLabel);
  tr.appendChild(tdValue);

  table.appendChild(tr);
};

getSumBtn.addEventListener("click", getSum);
