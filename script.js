// Get the sentence, text box, and result area from the page.
const sentence = document.getElementById("sentence").textContent;
const typingInput = document.getElementById("typingInput");
const result = document.getElementById("result");

// Start the timer when the user begins typing for the first time.
let startTime = 0;
typingInput.addEventListener("input", function () {
  if (startTime === 0) {
    startTime = Date.now();
  }

  // Only calculate the speed after the whole sentence is typed.
  if (typingInput.value === sentence) {
    const endTime = Date.now();
    const secondsTaken = (endTime - startTime) / 1000;
    const wordCount = sentence.split(" ").length;
    const wordsPerMinute = Math.round((wordCount / secondsTaken) * 60);
    result.textContent = `Great job! Your speed was ${wordsPerMinute} words per minute.`;
  }
});
