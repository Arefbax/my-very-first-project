let textArea = document.querySelector(".input-box");
let wordCount = document.querySelector("#words");
let charCount = document.querySelector("#chars");
let twitterLimit = document.querySelector("#twitter");
let facebookLimit = document.querySelector("#facebook");

function charCounter(selectedText, charCount) {
  textLength = selectedText.length;
  charCount.textContent = textLength;
  console.log(textLength);
  return textLength;
}

function twitterAndFacebookLimitCounter(numOfChars, twitterLimit, facebookLimit) {
  const twitterCharLimit = 280;
  const facebookCharLimit = 2200;
  twitterLimit.textContent = twitterCharLimit - numOfChars;
  facebookLimit.textContent = facebookCharLimit - numOfChars;

  if ((+twitterLimit.textContent) < 0) {
    twitterLimit.style.color = "red";
    twitterLimit.classList.remove("shake");
    void twitterLimit.offsetWidth;
    twitterLimit.classList.add("shake");
  }
  else {
    twitterLimit.style.color = "rgba(0, 0, 0, 0.65)";
  }

    if ((+facebookLimit.textContent) < 0) {
    facebookLimit.style.color = "red";
    facebookLimit.classList.remove("shake");
    void facebookLimit.offsetWidth;
    facebookLimit.classList.add("shake");
  }
  else {
    facebookLimit.style.color = "rgba(0, 0, 0, 0.65)";
  }
}

function wordCounter(currentText) {
  let trimmed = currentText.trim();

  if (trimmed === "") {
    wordCount.textContent = 0;
    return 0;
  }

  let words = trimmed.split(/\s+/);

  wordCount.textContent = words.length;
  return words.length;
}


textArea.addEventListener("input", function getTextContent() {
  const currentText = textArea.value;
  numOfChars = charCounter(currentText, charCount);
  twitterAndFacebookLimitCounter(numOfChars, twitterLimit, facebookLimit);
  wordCounter(currentText);
});

textArea.addEventListener("keydown", function (e) {
  if (e.key === " " && textArea.selectionStart === 0) {
    e.preventDefault();
  }
});