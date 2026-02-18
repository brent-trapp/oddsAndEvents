//   The application contains a form that allows users to input a number.
const userInput = document.createElement("input");
const userBank = [];
const oddBank = [];
const evenBank = [];
const addBtn = document.createElement("button");
const sortOneBtn = document.createElement("button");
const sortAllBtn = document.createElement("button");
addBtn.innerText = "Add Number";
sortOneBtn.innerText = "Sort One";
sortAllBtn.innerText = "Sort All";

addBtn.addEventListener("click", function(){
userBank.push(userInput);
});

sortOneBtn.addEventListener("click", function(){
if(userBank[0]%2 === 0){
    evenBank.push(userBank[0]);
}else{
    oddBank.push(userBank[0]);
}
userBank.splice(0,1);
});

sortAllBtn.addEventListener("click", function(){
for (i = 0; i<userBank.length; i++){
    if (userBank[i]%2===0){
        evenBank.push(userBank[i]);
    }else {
        oddBank.push(userBank[i]);
    }
}
userBank.splice(0, (userBank.length-1))
});

//    When the user clicks the "Add number" button, the number they entered into the input field should be added to the number bank.

//    The number bank should display all of the numbers that the user has entered.
function render(){
    const $app = document.querySelector("#app");
    $app.innerHTML =`
    <h1>Odds and Events</h1>
    <form>
        <p>Add a number to the bank</p>
        <InputBar></InputBar>
        <AddBtn></AddBtn>
        <SortOneBtn></SortOneBtn>
        <SortAllBtn></SortAllBtn>
    </form>
    <h2>Bank</h2>
    <BankList></BankList>
    <h2>Odds</h2>
    <OddsList></OddsList>
    <h2>Evens></h2>
    <EvensList></EvensList>
    `;
    $app.querySelector("InputBar").replaceWith(userInput);
    $app.querySelector("AddBtn").replaceWith(addBtn);
    $app.querySelector("SortOneBtn").replaceWith(sortOneBtn);
    $app.querySelector("SortAllBtn").replaceWith(sortAllBtn);
    $app.querySelector("BankList").replaceWith(userBank);
    $app.querySelector("OddsList").replaceWith(oddBank);
    $app.querySelector("EvensList").replaceWith(evenBank);
}
render();