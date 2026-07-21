type CardData  ={
    cardNumber: string
cardHolder: string
expiryDate: string
cvv: string
bankCode: string
cardType: 'credit' | 'debit' | 'atm'

};
const cardType1: CardData = {
  cardNumber: 'PAY-001',
  cardHolder: 'John Doe',
  expiryDate: '12/25',
  cvv: '123',
  bankCode: 'VCB',
  cardType: 'credit'
  };
console.log(cardType1.cardNumber);
console.log(cardType1.cardHolder);
console.log(cardType1.expiryDate);
console.log(cardType1.cvv);
console.log(cardType1.bankCode);
console.log(cardType1.cardType);

const cardType2: CardData = {
  cardNumber: 'PAY-002',
  cardHolder: 'Jane Smith',
    expiryDate: '11/24',
    cvv: '456',
    bankCode: 'ACB',
    cardType: 'debit'
};
console.log(cardType2.cardNumber);
console.log(cardType2.cardHolder);
console.log(cardType2.expiryDate);
console.log(cardType2.cvv);
console.log(cardType2.bankCode);
console.log(cardType2.cardType);

const cardType3: CardData = {
    cardNumber: 'PAY-003',
    cardHolder: 'Alice Johnson',
    expiryDate: '10/23',
    cvv: '789',
    bankCode: 'TCB',
    cardType: 'atm'
};
console.log(cardType3.cardNumber);
console.log(cardType3.cardHolder);
console.log(cardType3.expiryDate);
console.log(cardType3.cvv);
console.log(cardType3.bankCode);
console.log(cardType3.cardType);


console.log('bài 2: 📝 Bài 2: Mảng Object + Vòng lặp');
type CardData2  ={
    cardNumber: string
cardHolder: string
expiryDate: string
cvv: string
bankCode: string
cardType: 'credit' | 'debit' | 'atm'
};

// Mảng chứa nhiều bộ data test
const cardList: CardData2[] = [
  { cardNumber: '4111-****-****-1234', cardHolder: 'AA',  expiryDate: '2018', cvv: '123', bankCode: 'TCB', cardType: 'credit' },
    { cardNumber: '5111-****-****-5678', cardHolder: 'BB',  expiryDate: '2029', cvv: '456', bankCode: 'ACB', cardType: 'debit' },
    { cardNumber: '6111-****-****-9012', cardHolder: 'CC',  expiryDate: '2028', cvv: '789', bankCode: 'VCB', cardType: 'atm' },
];

// Dùng vòng lặp để kiểm tra
for (const card of cardList) {
  console.log('${card.cardNumber} | ${card.bankCode} | ${card.cardType}');
}
console.log('Tổng: ${cardList.length} thẻ');


console.log('Bài 3');
// Bài 3: Object truyền vào hàm
// Cho hàm có sẵn:
function validateCard(card: CardData): string {
  // Kiểm tra expiryDate
  if (card.expiryDate < '2027') {
    return 'Thẻ ' + card.cardType + ' ' + card.bankCode +' da het han';
    }

  else{
  return 'Thẻ ' + card.cardType + ' ' + card.bankCode +' còn hạn';
  }

}

// dùng return để kiểm tra expiryDate của từng thẻ, nếu hết hạn thì trả về thông báo hết hạn, còn hạn thì trả về thông báo còn hạn
// dùng console.log để in ra thông báo của từng thẻ

// Tự tạo 3 object CardData và gọi tới function validateCard()
const card1: CardData = {
  cardNumber: '4111-****-****-1234',
  cardHolder: 'AA',
  expiryDate: '2018',
  cvv: '123',
  bankCode: 'TCB',
  cardType: 'credit'
};

const card2: CardData = {
  cardNumber: '5111-****-****-5678',
  cardHolder: 'BB',
  expiryDate: '2029',
  cvv: '456',
  bankCode: 'ACB',
  cardType: 'debit'
};

const card3: CardData= {
  cardNumber: '6111-****-****-9012',
  cardHolder: 'CC',
  expiryDate: '2028',
  cvv: '789',
  bankCode: 'VCB',
  cardType: 'atm'
};

//gọi tới hàm validateCard() và in ra thông báo của từng thẻ
console.log(validateCard(card1));
console.log(validateCard(card2));
console.log(validateCard(card3));


