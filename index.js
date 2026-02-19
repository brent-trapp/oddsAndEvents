const userBank = [];
const oddBank = [];
const evenBank = [];
const sortOneBtn = document.createElement("button");
const sortAllBtn = document.createElement("button");
sortOneBtn.innerText = "Sort One";
sortAllBtn.innerText = "Sort All";

function addToUserBank(n) {
  userBank.push(Number(n));
}

function sortOne() {
  if (userBank[0] % 2 === 0) {
    evenBank.push(userBank[0]);
  } else {
    oddBank.push(userBank[0]);
  }
  userBank.splice(0, 1);
}

function sortAll() {
  for (i = 0; i < userBank.length; i++) {
    if (userBank[i] % 2 === 0) {
      evenBank.push(userBank[i]);
    } else {
      oddBank.push(userBank[i]);
    }
  }
  userBank.splice(0, userBank.length);
}

sortOneBtn.addEventListener("click", function (e) {
  e.preventDefault();
  sortOne();
  render();
});

sortAllBtn.addEventListener("click", function (e) {
  e.preventDefault();
  sortAll();
  render();
});

function InputBar() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Add a number to the bank:
      <input name="count" type="number" min="1" />
    </label>
    <button>Add Number</button>
  `;
  $form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData($form);
    const input = data.get("count");
    addToUserBank(input);
    render();
  });
  return $form;
}

function DispUserBank() {
  const $p = document.createElement("p");
  $p.classList.add("Bank");
  $p.innerHTML = `${userBank}`;
  return $p;
}

function DispEvenBank() {
  const $p = document.createElement("p");
  $p.classList.add("Bank");
  $p.innerHTML = `${evenBank}`;
  return $p;
}

function DispOddBank() {
  const $p = document.createElement("p");
  $p.classList.add("Bank");
  $p.innerHTML = `${oddBank}`;
  return $p;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Events</h1>
    <section>
      <InputBar></InputBar>
      <sortOneBtn></sortOneBtn>
      <sortAllBtn></sortAllBtn>
    </section>
    <h2>Bank</h2>
    <BankList></BankList>
    <h2>Odds</h2>
    <OddsList></OddsList>
    <h2>Evens</h2>
    <EvensList></EvensList>
    `;
  $app.querySelector("InputBar").replaceWith(InputBar());
  $app.querySelector("sortOneBtn").replaceWith(sortOneBtn);
  $app.querySelector("sortAllBtn").replaceWith(sortAllBtn);
  $app.querySelector("BankList").replaceWith(DispUserBank());
  $app.querySelector("OddsList").replaceWith(DispOddBank());
  $app.querySelector("EvensList").replaceWith(DispEvenBank());
}
render();
