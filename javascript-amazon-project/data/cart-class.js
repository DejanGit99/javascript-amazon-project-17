import { validDeliveryOption } from "./deliveryOptions.js";

//OOP Object-Oriented-Programing (class) 
//Njegovom primenom brisemo OOP funkciju i nema potrebe za returnom

class Cart {
  cartItems;  //ovako dodajemo propery,class-u ovo je Class Field,public class property
  #localStorageKey;//# označava privatno svojstvo klase(tj.ne moze se menjati njen value van same klase) private class property

  constructor(localStorageKey){ //pocetno podesavanje koje se izvrsuje prilikom kreiranja scakog novog objekta

    this.#localStorageKey = localStorageKey               //instance of a class / konkretan objekat kreiran na osnovu klase
    this.#loadFromStorage(); 

  }

  #loadFromStorage() { 
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)); 
  
    if (!this.cartItems){ 
      this.cartItems = [{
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

  saveToStorage (){  
    localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems)); 
  }

  addToCart (productId){ 
    let matchingItem;
  
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });
  
    if (matchingItem){
      matchingItem.quantity += 1;
    } else {
      this.cartItems.push({
        productId : productId,
        quantity : 1,
        deliveryOptionId: '1'
      });
    }
    this.saveToStorage();  
  }

  removeFromCart (productId) { 
    const newCart = [];

    this.cartItems.forEach((cartItem)=>{
    if (cartItem.productId !== productId){
      newCart.push(cartItem);
    }
    });

    this.cartItems = newCart;

    this.saveToStorage(); 
  }

  updateDeliveryOption (productId,deliveryOptionId) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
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

    this.saveToStorage(); 
  }
}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);