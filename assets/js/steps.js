const editableList = [1, 2, 3, 4, 5];

const middleInsertIndex = 1;
const itemsDeleted = 0;
const middleValues = ["w", "trtr"];

editableList.splice(middleInsertIndex, itemsDeleted, ...middleValues);

const lastElementIndex = editableList.length - 1;
const singleItemDeleted = 1;
const trailingValues = ["vvv", "a", "hello"];

editableList.splice(lastElementIndex, singleItemDeleted, ...trailingValues);

console.log(editableList);
