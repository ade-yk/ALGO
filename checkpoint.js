function analyzeSentence(sentence) {
  var lengthCount = 0;
  var wordCount = 1;
  var vowelCount = 0;

  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];
    lengthCount++;
    if (ch === ".") {
      break;
    }
    if (ch === " ") {
      wordCount++;
    }
    if ("aeiouAEIOU".includes(ch)) {
      vowelCount++;
    }
  }
  return { length: lengthCount, words: wordCount, vowels: vowelCount };
}
const sentence = "Hello Algo World.";
console.log(analyzeSentence(sentence));
