let balanceDisplay = document.querySelector(".balanceDisplay");
const txnName = document.querySelector("#txnName");
const txnAmt = document.querySelector("#txnAmt");
const typeOfTxn = document.querySelector(".type")
const form = document.querySelector("form");
// let delBtn = document.querySelector(".btn")
let totalIncome = 0;
let totalExpense = 0;
let allTxns = [];
//get data from local storage
window.addEventListener("DOMContentLoaded", () => {
    const savedTxns = JSON.parse(localStorage.getItem("transactions")) || [];
    allTxns = savedTxns;
    allTxns.forEach((txn) => renderTxn(txn));
    updateBalance();
});
//render txn
function renderTxn(txn) {
    // create li of history
    const txnHistory = document.querySelector(".txnHistory");
    const txn1 = document.createElement("li");
    let sign = txn.type === "income" ? "+" : "-"
    txn1.innerHTML = `<span>Name: <b>${txn.name}</b> ${sign} Rs: <b>${txn.amount}</b></span>`;
    // delete button
    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete Txn";
    delBtn.style.padding = "1rem"
    delBtn.classList.add("delBtn")
    delBtn.dataset.id = txn.txnId;
    txn1.appendChild(delBtn);
    //add txn in ul
    txnHistory.prepend(txn1);
    // current income or expense
    if (txn.type === "income") {
        totalIncome += txn.amount;
        //add classlist income
        txn1.classList.add("income")
    } else {
        totalExpense += txn.amount
        //add classlist expense
        txn1.classList.add("expense")
    }
    //delete txn
    delBtn.addEventListener("click", () => {
        //extract id of the deleted txn button
        const idToDelete = Number(delBtn.dataset.id);
        //check the txn to delete
        const txnToDelete = allTxns.find((t) => t.txnId === idToDelete)
        //remove from array
        allTxns = allTxns.filter((t) => t.txnId !== idToDelete);
        localStorage.setItem("transactions", JSON.stringify(allTxns))
        //remove li of the txn
        txn1.remove();
        // delete the amount of txn that is delete
        if (txnToDelete.type === "income") {
            totalIncome -= txnToDelete.amount;
            //remove classlist income
            txn1.classList.remove("income")
        } else {
            totalExpense -= txnToDelete.amount
            //remove classlist expense
            txn1.classList.remove("expense")
        }
        updateBalance();
    })
}
// add new txn
form.addEventListener("submit", (e) => {
    e.preventDefault();
    // name
    const nameOfProduct = txnName.value;
    let priceOfProduct = Number(txnAmt.value);
    if (priceOfProduct < 0) {
        return alert("Price can't be negative or 0")
    }
    //error
    if (nameOfProduct === "") {
        return alert("enter valid name of product")
    }
    if (isNaN(priceOfProduct)) {
        return alert("enter valid number")
    }
    // positive and negative
    const expInc = typeOfTxn.value;
    if (!expInc) {
        return alert("select type of transaction");
    }
    //category
    const category = document.querySelector(".category");
    if (!category.value) {
        return alert("select category")
    }
    // console.log('categ while adding')
    const txn = { name: nameOfProduct, amount: priceOfProduct, type: expInc, txnId: Date.now(), category: category.value }
    let allTxns = JSON.parse(localStorage.getItem("transactions")) || [];
    allTxns.push(txn);
    //save to local storage
    localStorage.setItem("transactions", JSON.stringify(allTxns));
    // console.log("all txns", allTxns);
    alert(`Category of ${nameOfProduct} is ${category.value}`)
    renderTxn(txn)
    updateBalance();
    //clear inputs
    txnName.value = "";
    txnAmt.value = ""
})
//update balance
function updateBalance() {
    //calculate actual balance
    let actualRemainingAmt = totalIncome - totalExpense;
    // actualRemainingAmt < 0 ?
    balanceDisplay.innerText = `Balance Display: ${actualRemainingAmt}`;
}
//sort by
const sort = document.querySelector(".sort");
sort.addEventListener("change", () => {
    const txnAll = localStorage.getItem("transactions");
    allTxns = JSON.parse(txnAll);
    // console.log(allTxns)
    //oldest - first to last
    if (sort.value === "time") {
        console.log("sort based on time");
        allTxns = allTxns.sort((a, b) => a.txnId - b.txnId);
        //latest
    } else if (sort.value === "timeR") {
        console.log("sort based on time");
        allTxns = allTxns.sort((a, b) => b.txnId - a.txnId);
    }
    console.log("sorted", allTxns)
    const txnHistory = document.querySelector(".txnHistory");
    txnHistory.innerHTML = "";
    // Re-render all transactions in new order
    allTxns.forEach(txn => renderTxn(txn));
})
//sort by category
const category = document.querySelector(".category");
category.addEventListener("change", () => {
    //get all tasks and save in all txns
    allTxns = JSON.parse(localStorage.getItem("transactions")) || [];
    //filter category
    console.log("task before category", allTxns)
    const filteredTxns = category.value === "all" ? allTxns : allTxns.filter(t => t.category === category.value)
    console.log("task according to category", filteredTxns)
    //clear history
    const txnHistory = document.querySelector(".txnHistory");
    txnHistory.innerHTML = "";
    //render all tasks
    filteredTxns.forEach((t) => renderTxn(t))
    console.log("tasks rendered")
})


