export const deliveryOptions = [{
  id: '1',
  deliveryDays: 7,
  priceCents: 0
},{
  id: '2',
  deliveryDays: 3,
  priceCents: 499
},{
  id: '3',
  deliveryDays: 1,
  priceCents: 999
}];

export function getDeliveryOption(deliveryOptionId){
  let deliveryOption;

// Prolazi kroz sve dostupne opcije dostave.(1,2,3)
deliveryOptions.forEach((option) => {

  // Ako je pronađena opcija sa odgovarajućim ID-em...(1,2,3)
  if (option.id === deliveryOptionId) {

    // ...sačuvaj tu opciju u promenljivu deliveryOption.
    deliveryOption = option;
  }
});

return deliveryOption || deliveryOptions[0]
}

export function validDeliveryOption(deliveryOptionId){
  let found = false;

  deliveryOptions.forEach((option) => {
    if(option.id === deliveryOptionId){
      found = true;
    }
  });
  return found;
}