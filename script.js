let array = [1, 2, 3, 4, 5, 6];

function arr(array) {
  let newArr = array.sort((a, b) => b - a);
  let result = newArr[0] * newArr[1];
  return result;
}

console.log(arr(array));
