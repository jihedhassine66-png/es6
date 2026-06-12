const transactions = [
    { id: 1, user: "Alice", amount: 120, type: "credit", success: true },
    { id: 2, user: "Bob", amount: 50, type: "debit", success: false },
    { id: 3, user: "Alice", amount: 70, type: "debit", success: true },
    { id: 4, user: "Charlie", amount: 200, type: "credit", success: true },
    { id: 5, user: "Bob", amount: 30, type: "debit", success: true },
    { id: 6, user: "Alice", amount: 300, type: "credit", success: true }
];
let transactionsreussites = transactions.filter(transaction => transaction.success);
console.log("transactions reussites:", transactionsreussites);
let transactionsformatees = transactions.map(transaction => `${transaction.user}:${transaction.type} £${transaction.amount}`);
console.log("transactions formatees:", transactionsformatees);
let sup50 = transactions.find(transaction => transaction.amount > 50);
console.log("premiere transaction > 50:", sup50);
let total = transactionsreussites.filter(transaction => transaction.type === "credit").reduce((total, transaction) => total + transaction.amount, 0);
console.log("total credits reussites:", total);
let soldeparuser = transactionsreussites.reduce((solde, transaction) => {
    !solde[transaction.user]? solde[transaction.user] = 0 : null;
    transaction.type === "credit" ? solde[transaction.user] += transaction.amount : solde[transaction.user] -= transaction.amount;
    return solde;
}, {});
console.log("solde par utilisateur:", soldeparuser);
let soldesup100 = Object.entries(soldeparuser).filter(([user,solde]) => solde >100);
console.log("utilisateurs avec solde > 100:", soldesup100);