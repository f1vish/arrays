const endingNumbers = new Array(7, 8, 9);
const elementsToPrepend = new Array(1, 2, 3);

endingNumbers.unshift(...elementsToPrepend);
console.log(endingNumbers);
