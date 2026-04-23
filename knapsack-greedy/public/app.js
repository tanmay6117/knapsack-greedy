function addRow(weight = "", profit = "") {
    let table = document.getElementById("itemsTable");

    let row = table.insertRow();

    row.innerHTML = `
        <td><input type="number" class="weight" value="${weight}"></td>
        <td><input type="number" class="profit" value="${profit}"></td>
        <td><button onclick="removeRow(this)"></button></td>
    `;
}

function removeRow(btn) {
    let row = btn.parentNode.parentNode;
    row.remove();
}

// Example data (for quick demo)
function fillExample() {
    document.getElementById("capacity").value = 50;

    document.getElementById("itemsTable").innerHTML = `
        <tr>
            <th>Weight</th>
            <th>Profit</th>
            <th>Remove</th>
        </tr>
    `;

    addRow(10, 60);
    addRow(20, 100);
    addRow(30, 120);
}

async function solve() {

    let capacity = Number(document.getElementById("capacity").value);

    let weights = document.getElementsByClassName("weight");
    let profits = document.getElementsByClassName("profit");

    let items = [];

    for (let i = 0; i < weights.length; i++) {
        let w = Number(weights[i].value);
        let p = Number(profits[i].value);

        if (!isNaN(w) && !isNaN(p) && w > 0 && p > 0) {
            items.push({ weight: w, profit: p });
        }
    }

    if (items.length === 0 || capacity <= 0) {
        alert("Enter valid data!");
        return;
    }

    let res = await fetch("/api/knapsack", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            capacity: capacity,
            items: items
        })
    });

    let result = await res.json();

    let html = `<h3> Max Profit: ${result.maxProfit.toFixed(2)}</h3><br>`;

    html += "<b>Selected Items:</b><br>";

    result.selectedItems.forEach(item => {
        let ratio = (item.profit / item.weight).toFixed(2);

        html += `
        Weight: ${item.weight}, 
        Profit: ${item.profit}, 
        Ratio: ${ratio}, 
        Taken: ${item.taken.toFixed(2)}<br>
        `;
    });

    html += `
    <br><b>Explanation:</b><br>
    Items are selected based on highest profit/weight ratio.<br>
    Fraction is taken when capacity is insufficient.
    `;

    document.getElementById("output").innerHTML = html;
}