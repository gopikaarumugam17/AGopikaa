let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveData(){
localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense(){

const name=document.getElementById("expenseName").value.trim();
const category=document.getElementById("category").value;
const amount=parseFloat(document.getElementById("amount").value);
const date=document.getElementById("date").value;

if(name=="" || category=="" || !amount || date==""){
alert("Please fill all fields");
return;
}

expenses.push({
name,
category,
amount,
date
});

saveData();

document.getElementById("expenseName").value="";
document.getElementById("category").value="";
document.getElementById("amount").value="";
document.getElementById("date").value="";

displayExpenses();

}

function displayExpenses(){

const search=document.getElementById("search").value.toLowerCase();

const table=document.getElementById("expenseTable");

table.innerHTML="";

let total=0;
let highest=0;

expenses
.filter(expense=>

expense.name.toLowerCase().includes(search) ||

expense.category.toLowerCase().includes(search)

)

.forEach((expense,index)=>{

total+=expense.amount;

if(expense.amount>highest){
highest=expense.amount;
}

table.innerHTML+=`

<tr>

<td>${expense.name}</td>

<td>${expense.category}</td>

<td>₹${expense.amount.toFixed(2)}</td>

<td>${expense.date}</td>

<td>

<button class="deleteBtn" onclick="deleteExpense(${index})">
Delete
</button>

</td>

</tr>

`;

});

document.getElementById("totalExpense").innerHTML="₹"+total.toFixed(2);
document.getElementById("transactions").innerHTML=expenses.length;
document.getElementById("highestExpense").innerHTML="₹"+highest.toFixed(2);

}

function deleteExpense(index){

if(confirm("Delete this expense?")){

expenses.splice(index,1);

saveData();

displayExpenses();

}

}

displayExpenses();