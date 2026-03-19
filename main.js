const qustions = document.querySelector('.qr');
const answers = document.querySelector('.answers');
const items = document.querySelector('.item');


let item1 = document.querySelector('#answer1');
let item2 = document.querySelector('#answer2');
let item3 = document.querySelector('#answer3');
let item4 = document.querySelector('#answer4');

let toggle1 = document.querySelector('#toggle1');
let toggle2 = document.querySelector('#toggle2');
let toggle3 = document.querySelector('#toggle3');
let toggle4 = document.querySelector('#toggle4');


toggle1.addEventListener('mouseover', function () {
    item1.style.display = 'block';
    this.src = 'assets/images/icon-minus.svg';
});

toggle2.addEventListener('mouseover', function () {
    item2.style.display = 'block';
    this.src = 'assets/images/icon-minus.svg';
});

toggle3.addEventListener('mouseover', function () {
    item3.style.display = 'block';
    this.src = 'assets/images/icon-minus.svg';
});

toggle4.addEventListener('mouseover', function () {
    item4.style.display = 'block';
    this.src = 'assets/images/icon-minus.svg';
});

toggle1.addEventListener('mouseout', function () {
    item1.style.display = 'none';
    this.src = 'assets/images/icon-plus.svg';
});

toggle2.addEventListener('mouseout', function () {
    item2.style.display = 'none';
    this.src = 'assets/images/icon-plus.svg';
});

toggle3.addEventListener('mouseout', function () {
    item3.style.display = 'none';
    this.src = 'assets/images/icon-plus.svg';
});

toggle4.addEventListener('mouseout', function () {
    item4.style.display = 'none';
    this.src = 'assets/images/icon-plus.svg';
});