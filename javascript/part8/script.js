// example 1

document.getElementById("changeTextButton").addEventListener("click", () => {
  let paragraph = document.getElementById("myParagraph");
  console.log(paragraph);
  paragraph.textContent = "the paragraph is changed";
});

//example 2
document
  .getElementById("highlightFirstCity")
  .addEventListener("click", function () {
    let hold = document.getElementById("citiesList");
    citiesList.firstElementChild.classList.add("highlight");
  });

//example 3
document.getElementById("changeOrder").addEventListener("click", function () {
  let coffeeType = document.getElementById("coffeeType");
  coffeeType.textContent = "Espresso";
  coffeeType.style.backgroundColor = "brown";
});

//example 4

document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";
  document.getElementById("shoppingList");
  shoppingList.appendChild(newItem);
});

//exampl 5

document.getElementById("removeLastTask").addEventListener('click', function () {
    let taskList = document.getElementById("taskList");
    taskList.lastElementChild.remove()
})

//example 6
document.getElementById("clickMeButton")
  .addEventListener("click", function () {
    alert("hey sexy!");
  });

//example 7
  
document
  .getElementById("teaList")
  .addEventListener('click', function (event) {
    if (event.target && event.target.matches(".teaItem")) {
      alert("you selected "+ event.target.textContent)
    }
  })
//eample 8
document
  .getElementById("feedbackForm")
  .addEventListener('submit', function (event) {
    event.preventDefault();
    let feedbackInput = document.getElementById("feedbackInput").value;
    console.log(feedbackInput);
    document.getElementById("feedbackDisplay").textContent = `feedback is ${feedbackInput}`;
    feedbackInput.style.color= "brown"

  })

//example 9
  
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("domStatus").textContent = "DOM fully Loaded";
});
//example 10

document.getElementById("toggleHighlight").addEventListener("click", function () {
  let descriptionText = document.getElementById("descriptionText");
  descriptionText.classList.add("highlight");
})
