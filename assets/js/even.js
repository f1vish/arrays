const integerList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenDivisor = 2;

for (let i = 0; i < integerList.length; i++) {
  if (integerList[i] % evenDivisor === 0) {
    console.log(integerList[i]);
  }
}
