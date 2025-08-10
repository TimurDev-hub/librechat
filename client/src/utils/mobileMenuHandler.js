'use strict';

export default () => {
    document
        .querySelector('#mobile-menu')
        .classList.toggle('-translate-y-full');

    const button = document.querySelector('#burger-button');

    button.querySelector('#fstLine').classList.toggle('firstBurgerButtonLine');
    button.querySelector('#sndLine').classList.toggle('secondBurgerButtonLine');
    button.querySelector('#trdLine').classList.toggle('thirdBurgerButtonLine');
};
