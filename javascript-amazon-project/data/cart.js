import { validDeliveryOption } from "./deliveryOptions.js";

export let cart;

loadFromStorage(); //učitaj mi podatke iz localStorage-a

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart')); // funkcija kaze => povuci podatke(proizvode) iz cart-a OSIM AKO NISU ovi ispod podaci koji sluze za pravilan rad carta

  if (!cart){
    // Ako nema sačuvanih podataka u localStorage-u,
    // postavljamo početne podatke za korpu.
    cart = [{
      productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity : 2,
      deliveryOptionId: '1'
    },{
      productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity : 1,
      deliveryOptionId: '2'
    }
    ];
  }
}

function saveToStorage (){ // funkcija kaze => podatke(proizvode) iz cart-a, sačuvaj u localStorage kao string 
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function addToCart (productId){ //funkcija za dodavanje prozivoda u cart
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  if (matchingItem){
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId : productId,
      quantity : 1,
      deliveryOptionId: '1'
    });
  }
  saveToStorage();  //ako dodamo proizvod,sačuvaj ga u localStorage
}

export function removeFromCart (productId) { //funkcija brisanja proizvoda iz carta
   const newCart = [];

   cart.forEach((cartItem)=>{
    if (cartItem.productId !== productId){
      newCart.push(cartItem);
    }
   });

   cart = newCart;

   saveToStorage(); //ako obrisemo proizvod,sačuvaj promenu u localStorage
}

export function updateDeliveryOption (productId,deliveryOptionId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  if (!matchingItem){
    return;
  }

  if (!validDeliveryOption(deliveryOptionId)){
    return;
  }

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage(); //ako updatujemo opciju za dostavu proizvoda,sačuvaj promenu u localStorage-u
}