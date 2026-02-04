let listName = "Quý, Nam, Lan, Hùng, Nam";
let student = listName.split(",");

console.log("Mảng sau khi chuyển đổi từ chuỗi sang là: ");
for (let i = 0; i < student.length; i++) {
  console.log(`${i + 1} ${student[i]}`);
}

console.log("Mảng sau khi đảo ngược là: ", student.reverse());
let nameSearch = "Lan";
nameSearch.includes(student);
if (nameSearch === false) {
  console.log(`Tên ${nameSearch} không tồn tại`);
} else {
  console.log(`Tên ${nameSearch} có tồn tại`);
}

let nameSearchIndex = "Nam";
nameSearchIndex.includes(student);
let index = nameSearchIndex.indexOf(student);
if (nameSearchIndex === false) {
  console.log(`Không tìm thấy ${nameSearchIndex} trong mảng`);
} else {
  console.log(`Vị trí của tên ${nameSearchIndex} trong mảng là: ${index + 1}`);
}

let price = [100, 200, 300, 400];

for (let i = 0; i < price.length; i++) {
  console.log(`${i + 1}. ${price[i]}`);
}

for (let i = 0; i < price.length; i++) {
  console.log(`Vị trí của giá ${price[i]} là: ${i}`);
}

let result = 0;
for (let i = 0; i < price.length; i++) {
  if (i % 2 === 0) {
    result += price[i];
  }
}

console.log(`Tổng giá trị của các ở vị trí chẵn là ${result}`);
