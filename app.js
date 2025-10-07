window.addEventListener("DOMContentLoaded", function () {
  // const heading = document.getElementsByTagName('h1');
  // console.log(heading);
  // const paragraphs = document.getElementsByTagName('p');
  // console.log(paragraphs);

  // const button = document.querySelector("button");
  // // console.log(button);
  // button.addEventListener('click', function(event) {
  //     event.preventDefault();
  //     console.log("The button was clicked");
  // });

  // JavaScript Submit Event Handler
  // Also retrieve value entered into the text input
  const form = document.querySelector("#registration-form");
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.querySelector("#fullname").value;
    console.log(nameInput);
  });

  // Click Event Handler Demo
  // Add a new box to the set of Boxes
  const addBoxButton = document.querySelector("#addBoxBtn");
  const container = document.querySelector(".container");

  addBoxButton.addEventListener("click", function (event) {
    event.preventDefault();

    const newBox = document.createElement("div");
    const text = document.createTextNode("New Box");
    /* or as an alternative you could use one of the following:*/
    // newBox.textContent = 'New Box';
    // newBox.innerHTML = "<strong>New Box</strong>";

    newBox.append(text);
    container.append(newBox);

    newBox.classList.add("box");
    /* or as an alternative you could use one of the following:*/
    // newBox.className = "box";
    // newBox.setAttribute('class', 'box');
  });

  // Mouseover event Demo
  // Change the colour of the boxes by adding and removing a class
  const boxes = document.querySelectorAll(".box");

  boxes.forEach(function (elem) {
    elem.addEventListener("mouseover", function (e) {
      e.target.classList.add("active");
    });

    elem.addEventListener("mouseout", function (e) {
      e.target.classList.remove("active");
    });
  });

  // Remove a box from the container
  const removeBtn = document.querySelector("#removeBoxBtn");
  removeBtn.addEventListener("click", function (event) {
    event.preventDefault();
    const lastBox = document.querySelector(".box:last-child");
    console.log(lastBox.textContent + " removed");
    lastBox.remove();
  });
});
