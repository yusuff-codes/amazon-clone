import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOption.js";
import { formatCurrency } from "../utils/money.js";

export function renderPaymentSummary() {
  let shippingPrice = 0;
  let productPrice = 0;
  let quantity = 0;
  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    productPrice += cartItem.quantity * product.priceCents;

    quantity += cartItem.quantity;

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPrice += cartItem.quantity * deliveryOption.priceCents;
  });
  const totalBeforeTax = productPrice + shippingPrice;
  const taxCent = 0.1 * totalBeforeTax;
  const totalAfterTax = totalBeforeTax + taxCent;

  const htmll = `
          <div class="payment-summary-title">Order Summary</div>

          <div class="payment-summary-row">
            <div>Items ${quantity}:</div>
            <div class="payment-summary-money">$${formatCurrency(productPrice)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(shippingPrice)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTax)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCent)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(totalAfterTax)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
        `;
  document.querySelector(".js-payment-summary").innerHTML = htmll;
  document.querySelector(".js-ttt").innerHTML = quantity;
}
