// delivery.js - პროგრამა, რომელიც შეკვეთის მიხედვით ითვლის მიტანის საფასურს.
// Rules: მიტანა უფასოა წევრებისთვის ან 50 ლარისა და მეტი შეკვეთის შემთხვევაში.
// სხვა შემთხვევაში მიტანა ღირს 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data — საწყისი მონაცემები
// შეკვეთის ჯამი, მიტანის მანძილი და მომხმარებლის წევრობის სტატუსი.

const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
let isFreeDelivery;

// calculation — გამოთვლა
// მიტანის საფასურის გამოთვლა მანძილის მიხედვით.

let deliveryFee = 3 + 0.5 * distanceKm;
console.log(deliveryFee);

// decision — გადაწყვეტილება
// შემოწმება, არის თუ არა მიტანა უფასო.
// თუ მომხმარებელი წევრია ან შეკვეთის ჯამი 50 ლარი ან მეტია,
// მიტანა უფასოა. სხვა შემთხვევაში მიტანა ფასიანია.

if (isMember) {
  isFreeDelivery = true;
  deliveryFee = 0;
} else if (orderTotal >= 50) {
  isFreeDelivery = true;
  deliveryFee = 0;
} else {
  isFreeDelivery = false;
}
// result — შედეგი
// საბოლოო ინფორმაციის გამოტანა: შეკვეთის ჯამი,
// მანძილი, მიტანის საფასური და უფასოა თუ არა მიტანა.
console.log(`შეკვეთის ჯამი:${orderTotal}`);
console.log(`მანძილი:${distanceKm}`);
console.log(`მიტანის ფასი:${deliveryFee}`);
console.log(isFreeDelivery == true ? "მიტანა უფასოა" : "მიტანა ფასიანია");