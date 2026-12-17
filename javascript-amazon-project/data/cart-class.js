import { validDeliveryOption } from "./deliveryOptions.js";

class Cart {

};

//OOP Object-Oriented-Programing (class)

//funkcijom Cart(kljucLocalStorage-a) generisemo vise kolica(cart-ova),
//Posto je Cart(localStorageKey) Factory Function njen zapis se kreira PascalCase-om
function Cart(localStorageKey) {
  const cart = {
    cartItems : undefined, //prethodni zapis export let cart = undefined,zapis u dosadasnjem proceduralnom programiranju  
    //cart >>> this - koristimo da bismo izbegli direktno navođenje imena objekta i omogućili da ista metoda radi sa različitim objektima 
  
    loadFromStorage() { //skraceni zapis, pre >>> loadFromStorage : function() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey)); 
    
      if (!this.cartItems){ //cart >>> this  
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
    },
  
    //posto je funkcija sačuvana unutar scopa-objekta cart,pri pozivanju moramo koristiti 
    //this.saveToStorage();
    saveToStorage (){  
      localStorage.setItem(localStorageKey,JSON.stringify(this.cartItems)); 
    },
  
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
    },
  
      removeFromCart (productId) { 
        const newCart = [];
    
        this.cartItems.forEach((cartItem)=>{
        if (cartItem.productId !== productId){
          newCart.push(cartItem);
        }
        });
    
        this.cartItems = newCart;
    
        this.saveToStorage(); 
    },
  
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
  };

  return cart;
}

//kreiranje kolica pozivanjem funkcije Cart(odgovarajuci kljuc localStorage-a u kojem se cuvaju kolica i proizvodi)
const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage(); 
businessCart.loadFromStorage(); 

console.log(cart);
console.log(businessCart)
