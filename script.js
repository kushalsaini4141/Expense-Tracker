const initialbalance = document.getElementById("initialbalance");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const transactionType = document.querySelector("#transactionType");
const addButton = document.getElementById("addButton");
const addblance = document.getElementById("addBalance");
const currentBalance = document.getElementById("currenBalance");
const tablebody = document.getElementById('tablebody');
const Initialerr = document.getElementById("IntiBalerr");
const descerr = document.getElementById("descriptionerr");
const Amoutnerr = document.getElementById("Amoutnerr");
const selecerr = document.getElementById("selecerr");



Initialerr.style.display = "none";
descerr.style.display = "none";
Amoutnerr.style.display = "none";
selecerr.style.display = "none";



const generateId = () => Date.now();

const saveTransaction = (transaction) => {
    localStorage.setItem("transactions", JSON.stringify(transaction));
};

const saveTotalBalance = (totalbalance) => {
    localStorage.setItem("totalbalance", totalbalance);
};


// State
const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
const savedbalance = (localStorage.getItem("totalbalance")) || 0;

currentBalance.innerText = `₹${savedbalance}`;



function formvalidation() {

    if (description.value === "") {
        descerr.style.display = "block";
        return;

    } else if (amount.value === "") {
        Amoutnerr.style.display = "block";
        return;

    } else if (transactionType.value === "") {
        selecerr.style.display = "block";
        return;

    } else {

        const newtransaction = {
            id: generateId(),
            description: description.value,
            amount: amount.value,
            transactionType: transactionType.value
        };

        transactions.push(newtransaction);

        descerr.style.display = "none";
        Amoutnerr.style.display = "none";
        selecerr.style.display = "none";

        description.value = "";
        amount.value = "";
        transactionType.value = "";

        renderTransactions(transactions);
    }
}


const renderTransactions = (transaction) => {

    tablebody.innerHTML = "";

    transaction.forEach((rentransaction) => {

        tablebody.innerHTML += `
       <tr>
      <td>${rentransaction.description}</td>
      <td>${rentransaction.transactionType}</td>
      <td>${rentransaction.amount}</td>
      </tr>`;
    });

    calculateBalance();
};


function calculateBalance() {

    const gettotalbalance = parseInt(
        localStorage.getItem('totalbalance') || 0
    );

    updatedbalance = transactions.reduce((acc, current) => {

        if (current.transactionType === "Income") {

            return acc + parseInt(current.amount);

        } else if (current.transactionType === "Expense") {

            return acc - parseInt(current.amount);
        }

    }, gettotalbalance);

    currentBalance.innerText = `₹${updatedbalance}`;
}



addblance.addEventListener("click", function (e) {

    e.preventDefault();

    if (initialbalance.value === "") {

        Initialerr.style.display = "block";
        return;

    } else {

        const oldTotal = parseInt(
            (localStorage.getItem("totalbalance")) || 0
        );

        const newtotal =
            oldTotal + parseInt(initialbalance.value);

        saveTotalBalance(newtotal);

        currentBalance.innerText = `₹${initialbalance.value}`;

        calculateBalance();

        Initialerr.style.display = "none";

        initialbalance.value = "";
    }
});


addButton.addEventListener("click", (e) => {

    e.preventDefault();

    formvalidation();

    saveTransaction(transactions);
});


renderTransactions(transactions);
calculateBalance();