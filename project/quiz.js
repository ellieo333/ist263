//const makes varable   google search taught me how to make a variable in javascript- i wanted the id in a varable to make it easier to call it
const form = document.getElementById("cat-quiz");
const resultText = document.getElementById("result-text");
const resultImg = document.getElementById("thank-you-img");
const results = document.getElementById("quiz-results");
const maxScore = 15;


// 5 questions, each worth 1-3 points, so totals range from 5 to 15.
// variable with 3 objects(responses) within it. each object has the max limit for the response, a heading and a paragraph

const resultRanges = [
  {
    max: 8,
    title: "Not Quite a Cat Person...Yet",
    message:
      "You like your space and a lively social life, and cats may not fit your routine yet. But cats are great at winning people over, so never say never!"
  },
  {
    max: 11,
    title: "Cat Person In Training",
    message:
      "You've got a good mix of cozy and social. With a little adjusting, and bonding, you and a cat would get along great. Maybe it's time to visit a shelter and start that bond!"
  },
  {
    max: 15,
    title: "Certified Cat Person",
    message:
      "You love a quiet home, a steady routine, and affection on your own terms, which is exactly what cats want too. I'd be surprised if you don't have a cat already! You and a cat were made for each other."
  }
];

form.addEventListener("submit", function (event) {

  event.preventDefault(); // prevents quiz from resetting after submitted

  const checkedAnswers = form.querySelectorAll('input[type="radio"]:checked'); //selects all clicked buttons in the form

  // add up the values (radio = text, so convert them to numbers with Number())
  let total = 0; //let is for changing variables 
  checkedAnswers.forEach(function (answer) {
    total += Number(answer.value); // += means add to whats already there
  });

  // find the first range whose max is at least the user total
  const result = resultRanges.find(function (range) {
    return total <= range.max;
  });

  // show the result
  results.hidden = false;
  resultText.innerHTML =
    '<div class="cloud-wrap"><div class="cloud-title"><h3>' + result.title + "</h3></div></div>" + "<p><strong>You Scored " + total + " Out Of " + maxScore + "!!</strong></p>" + "<p>" + result.message + "</p>";

  resultImg.hidden = false;

  // scroll the result into view (on small screens)
  results.scrollIntoView({ behavior: "smooth", block: "nearest" });
});