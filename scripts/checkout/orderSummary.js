import {
  cart,
  removeFromCart,
  updateDeliveryOption,
  decreaseQuantity,
} from "../../data/cart.js";
import { addToCart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import {
  deliveryOptions,
  getDeliveryOption,
} from "../../data/deliveryOption.js";
import { formatCurrency } from "../utils/money.js";
import { renderPaymentSummary } from "./paymentSummary.js";
export function renderOrderSummary() {
  let orderSummaryHTML = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingItem = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliveryOption(deliveryOptionId);

    const deliveryDate = new Date();
    const deliveryDays = deliveryOption.deliveryDays;

    deliveryDate.setDate(deliveryDate.getDate() + deliveryDays);

    while (deliveryDate.getDay() == 0 || deliveryDate.getDay() == 6) {
      deliveryDate.setDate(deliveryDate.getDate() + 1);
    }

    const dateString = deliveryDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

    orderSummaryHTML += `
    <div class="cart-item-container js-cart-item-container-${matchingItem.id}">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingItem.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingItem.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingItem.priceCents)}
                </div>
                <div class="product-quantity">
                  <button class="quantity-control-button js-decrease-quantity" data-product-id="${matchingItem.id}" type="button">-</button>
                  <span class="quantity-content">Quantity: <span class="quantity-label">${cartItem.quantity}</span></span>
                  <button class="quantity-control-button js-increase-quantity" data-product-id="${matchingItem.id}" type="button">+</button>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingItem.id}">
                    Delete
                  </span>
                </div>
              </div>


              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
             ${deliveryOptionHtml(matchingItem, cartItem)}
               
               
              </div>
            </div>
          </div>`;
  });

  function deliveryOptionHtml(matchingItem, cartItem) {
    let html = "";
    deliveryOptions.forEach((deliveryOption) => {
      const deliveryDate = new Date();
      const deliveryDays = deliveryOption.deliveryDays;

      deliveryDate.setDate(deliveryDate.getDate() + deliveryDays);

      while (deliveryDate.getDay() == 0 || deliveryDate.getDay() == 6) {
        deliveryDate.setDate(deliveryDate.getDate() + 1);
      }

      const dateString = deliveryDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      const priceString =
        deliveryOption.priceCents == 0
          ? "FREE -"
          : `$${formatCurrency(deliveryOption.priceCents)} -`;

      html += ` <div class="delivery-option js-delivery-option"
      data-product-id="${matchingItem.id}"
      data-delivery-option-id="${deliveryOption.id}"
      >
                  <input type="radio" class="delivery-option-input"
                  ${isChecked ? "checked" : ""}
                    name="delivery-option-${matchingItem.id}"
                    value="${deliveryOption.id}">
                  <div>
                    <div class="delivery-option-date">
                      ${dateString}
                    </div>
                    <div class="delivery-option-price">
                      ${priceString} Shipping
                    </div>
                  </div>
                </div>
                `;
    });
    return html;
  }
  document.querySelector(".js-order-summary").innerHTML = orderSummaryHTML;

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-increase-quantity").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      addToCart(productId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-decrease-quantity").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      decreaseQuantity(productId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}
