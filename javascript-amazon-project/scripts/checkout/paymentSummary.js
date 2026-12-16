import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import { formatCurrency } from '../utils/money.js'; 

export function renderPaymentSummary() {
  // Čuva ukupnu cenu svih proizvoda u korpi (u centima).
  let productPriceCents = 0;
  let shippingPriceCents = 0;

  // Prolazi kroz svaki proizvod u korpi.
  cart.forEach((cartItem) => {

    // Pronalazi informacije o proizvodu na osnovu productId.
    const product = getProduct(cartItem.productId);
    // Računamo ukupnu cenu proizvoda tako što :
    // productPriceCets += Cena proizvoda × količina proizvoda.
    productPriceCents += product.priceCents * cartItem.quantity;
    
    // Pronalazi informacije o izboru slanja.
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    // Računamo ukupnu cenu za Shipping & handling :
    // shippingPriceCents += za izabranu deliveryOpciju uzmi cenu i dodaj je
    shippingPriceCents += deliveryOption.priceCents
  });


  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;

  const paymentSummaryHTML = `
    <div class="payment-summary">
      <div class="payment-summary-title">
        Order Summary
      </div>

      <div class="payment-summary-row">
        <div>Items (3):</div>
        <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money js-test-shipping-price">$${formatCurrency(shippingPriceCents)}</div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
      </div>

      <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money js-test-order-total-price">$${formatCurrency(totalCents)}</div>
        
      </div>

      <button class="place-order-button button-primary">
        Place your order
      </button>
    `;

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
}
 