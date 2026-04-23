function fractionalKnapsack(capacity, items) {

    // Step 1: calculate profit/weight ratio
    items.forEach(item => {
        item.ratio = item.profit / item.weight;
    });

    // Step 2: sort by ratio descending
    items.sort((a, b) => b.ratio - a.ratio);

    let totalProfit = 0;
    let selected = [];

    // Step 3: pick items
    for (let item of items) {

        if (capacity >= item.weight) {
            capacity -= item.weight;
            totalProfit += item.profit;

            selected.push({
                weight: item.weight,
                profit: item.profit,
                taken: 1
            });

        } else {
            let fraction = capacity / item.weight;
            totalProfit += item.profit * fraction;

            selected.push({
                weight: item.weight,
                profit: item.profit,
                taken: fraction
            });

            break;
        }
    }

    return {
        maxProfit: totalProfit,
        selectedItems: selected
    };
}

module.exports = fractionalKnapsack;