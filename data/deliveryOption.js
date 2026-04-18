export const deliveryOptions = [
  {
    deliveryDays: 7,
    id: "1",
    priceCents: 0,
  },
  {
    deliveryDays: 3,
    id: "2",
    priceCents: 499,
  },
  {
    deliveryDays: 1,
    id: "3",
    priceCents: 999,
  },
];

export function getDeliveryOption(deliveryOptionId) {
  let matchingItem;
  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      matchingItem = option;
    }
  });
  return matchingItem || deliveryOptions[0];
}
