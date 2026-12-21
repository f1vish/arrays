const englishVowels = new Array("a", "e", "i", "o", "u", "y");

function countVowels(str, vowelsArray) {
  const lowerCaseText = str.toLowerCase();
  let vowelsCount = 0;

  for (let i = 0; i < lowerCaseText.length; i++) {
    if (vowelsArray.includes(lowerCaseText[i])) {
      vowelsCount++;
    }
  }

  return vowelsCount;
}

console.log(countVowels("hello to you", englishVowels));
console.log(countVowels("lorem ipsum dolor sit amet", englishVowels));
