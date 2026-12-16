import {renderOrderSummary} from '../../scripts/checkout/orderSummary.js';
import { renderPaymentSummary } from '../../scripts/checkout/paymentSummary.js';
import { loadFromStorage,cart } from "../../data/cart.js";

describe ('test suite : renderOrderSummary', () => {
  //pravi id=evi porizvoda
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6'
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d'

  //beforeEach koristimo kao osnovu za svaki it() test unutrar describe() bloka,u nasem slucaju beforeEach 
  beforeEach(() => {
    spyOn(localStorage,'setItem'); 
      
    document.querySelector('.js-test-container').innerHTML = `
    <div class = "js-order-summary"></div>
    <div class = "js-payment-summary"></div>
  `;// ove div-ove pravimo da bi imali gde da sacuvamo HTML orderSummary-a,kao i paymentSummary-a

  //simuliramo postojeću korpu(„Pretvaraj se da si otišao u pravi localStorage, pozvao getItem('cart'), i tamo pronašao ovu korpu sa dva proizvoda.“) iz localStorage-a (koristeći prave ID-eve proizvoda)
  spyOn(localStorage, 'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId : productId1,
      quantity : 2,
      deliveryOptionId: '1'
    },{
      productId : productId2,
      quantity : 1,
      deliveryOptionId: '2'
    }]); 
  });
  loadFromStorage();//iz stringa vracamo u objekat 
  renderOrderSummary();//printujemo test,u div koji smo napravili kao test
  renderPaymentSummary();
  });

  afterEach(()=>{
    document.querySelector('.js-test-container').innerHTML = ''; //koristimo da ne bi prikazivali html na stranici,tj da bi Jasmine izgledao lepse
  })
  
  it ('displays the cart',() => {
      expect (
        document.querySelectorAll('.js-cart-item-container').length
      ).toEqual(2);
  
      expect (
        document.querySelector(`.js-product-quantity-${productId1}`).innerText
      ).toContain('Quantity: 2');

      expect (
        document.querySelector(`.js-product-quantity-${productId2}`).innerText
      ).toContain('Quantity: 1');

      expect(
        document.querySelector(`.js-test-name-${productId1}`).innerText
      ).toEqual('Black and Gray Athletic Cotton Socks - 6 Pairs');

      expect(
        document.querySelector(`.js-test-name-${productId2}`).innerText
      ).toEqual('Intermediate Size Basketball');
      
      expect(
        document.querySelector(`.js-test-price-${productId1}`).innerText
      ).toEqual('$10.90');
      
      expect(
        document.querySelector(`.js-test-price-${productId2}`).innerText
      ).toEqual('$20.95');

    });
 
  it ('removes a product',() => {
    
  document.querySelector(`.js-delete-link-${productId1}`).click();

  expect (
    document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(1);
   
  expect(
    document.querySelector(`.js-cart-item-container-${productId1}`)
    ).toEqual(null);

  expect(
    document.querySelector(`.js-cart-item-container-${productId2}`)
    ).not.toEqual(null);
    
  expect(cart.length).toEqual(1);
  expect(cart[0].productId).toEqual(productId2);

  expect(
    document.querySelector(`.js-test-name-${productId2}`).innerText
  ).toEqual('Intermediate Size Basketball');

  expect(
    document.querySelector(`.js-test-price-${productId2}`).innerText
  ).toEqual('$20.95');
  
  });

  it ('test suite : updates the delivery Option',() => {
    document.querySelector(`.js-test-delivery-option-${productId1}-3`).click()

    expect(
      (document.querySelector(`.js-test-delivery-option-input-${productId1}-3`).checked)
    ).toEqual(true);

    expect(
      cart.length
      ).toEqual(2);

    expect(
      cart[0].productId
      ).toEqual(productId1);
    
    expect(
      cart[0].deliveryOptionId
    ).toEqual('3');

    expect(
      (document.querySelector('.js-test-shipping-price')
      ).innerText).toEqual('$14.98');

    expect(
      (document.querySelector('.js-test-order-total-price')).innerText
    ).toEqual('$63.50');
});
});