import { loadFromStorage } from "../../data/cart.js";
import { renderPaymentSummary } from '../../scripts/checkout/paymentSummary.js';

describe('test suite : renderPaymentSummary', () => {

  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeEach(() => {

    document.querySelector('.js-test-container').innerHTML = `
      <div class="js-payment-summary"></div>
    `;

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: productId1,
        quantity: 2,
        deliveryOptionId: '1'
      }, {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
      }]);
    });

    loadFromStorage();
    renderPaymentSummary();

  });

  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
  });

 
it('displays the payment summary', () => {

  // Proveravamo cenu svih proizvoda.
  expect(
    document.querySelectorAll('.payment-summary-row')[0]
      .querySelector('.payment-summary-money').innerText
  ).toEqual('$42.75');

  // Proveravamo cenu dostave.
  expect(
    document.querySelector('.js-test-shipping-price').innerText
  ).toEqual('$4.99');

  // Proveravamo ukupnu cenu pre poreza.
  expect(
    document.querySelectorAll('.payment-summary-row')[2]
      .querySelector('.payment-summary-money').innerText
  ).toEqual('$47.74');

  // Proveravamo porez.
  expect(
    document.querySelectorAll('.payment-summary-row')[3]
      .querySelector('.payment-summary-money').innerText
  ).toEqual('$4.77');

  // Proveravamo konačnu cenu.
  expect(
    document.querySelector('.js-test-order-total-price').innerText
  ).toEqual('$52.51');

});

});
