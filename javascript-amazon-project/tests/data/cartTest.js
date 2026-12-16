import 
{addToCart,cart,loadFromStorage,removeFromCart,updateDeliveryOption} from "../../data/cart.js";

describe('test suite : addToCart',() => {
 
  //beforeEach funkcija unutar describe() bloka koja  se koristi pre svakog it() testa i sluzi da svaki test dobije sveze pocetne informacije,u nasem slucaju ponavlja se spyOn setItem i za jedan i drugi test 

  beforeEach(() => {
    spyOn(localStorage,'setItem')
  });

  //SIMULIRAMO 1 PROIZVOD U LOCALSTORAGE-U

  it ('adds an existing product to the cart', () => {

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 1,
        deliveryOptionId : '1'
      }]); 
    });
    loadFromStorage(); //loadujemo storage da bi se podaci iz simuliranja učitali tj. da bi nam se pozivanjem getItema,pojavio ovaj jedan proizvod kojim testiramo)
    
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledWith(
      'cart',JSON.stringify(
        [{
          productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity : 2,
          deliveryOptionId : '1'
        }]
      )
    )
  });

  
  /* 
  it ('adds a new product to the cart', () => {
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);   //posto addToCart ne vraca neku vrednost kao u prethodnim primerima poredimo da li id postoji odnosno da li je njegova duzina 1
  });
  */  

  //Ovo kreiranje fake verzija (localStorage,setItem/getItem) radimo da nam ne bi TEST kod uticao na originalni kod

  //u nasem slucaju za ovaj primer izbacuje fail jer postpoji pocetna vredost carta kada se ucitava stranica(one dve stvari/itema koje smo uneli i cuvaju se u local storagu kao default) 
  
  //Da bi resili ovo koristimo Mocks => daje nam mogucnost da zamenimo method sa fake verzijom



  it ('adds a new product to the cart', () => {

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    
    loadFromStorage(); 
    // Ponovo učitava cart nakon spyOn-a, jer je cart već bio učitan pre nego što smo promenili getItem(),ovaj put zelimo da testiramo dodavanjem novog proizvoda i zato simuliramo da je localStorage , [].

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

    expect(cart.length).toEqual(1); //proveravamo da li cart ima tacno 1 element

    expect(localStorage.setItem).toHaveBeenCalledTimes(1); // toHaveBeenCalledTimes() proverava koliko je puta localStorage.setItem je pozvano u kodu iznad (nama odgovara sad 1)

    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify(
      [{
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 1,
        deliveryOptionId : '1'
      }]
    ));

    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6'); //proveravamo da li je prvi element u cartu bas taj proizvod

    expect(cart[0].quantity).toEqual(1); //proveravamo da li je cart quantity = 1   

  });   
});

//16i.

describe('test suit : removeFromCart', () => {
  
  beforeEach(() => {
    spyOn(localStorage,'setItem')
  })

  it('remove a productId that is in the cart',() => {
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 1,
        deliveryOptionId : '1'
      }])
    })

    loadFromStorage(); //ucitavamo imitaciju napravljenog proizvoda

    removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6'); //importovali smo funkciju removeFromCart i sada je pozivamo da ukloni proizvod iz kolica

    expect (cart.length).toEqual(0); //proveravamo da li je ukonjen proizvod iz cart-a i da li je cart length 0,posto je bio 1 kada je 1 proizvod bio unutra

    expect(localStorage.setItem).toHaveBeenCalledTimes(1); //proveravamo da li je setItem pozvan jednom

    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([])); //// Proveravamo da li je setItem pozvan sa ključem 'cart' i praznim nizom pretvorenim u string.
  })

  it('remove product that is not in the cart',() => {
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 1,
        deliveryOptionId : '1'
      }])
    })

    loadFromStorage();

    removeFromCart('id-koji-nema-u-kartu-trenutno');
    expect (cart.length).toEqual(1); //proveravamo da li ako brisemo Id nekog porizvoda koji nije u cartu se ne desava nista,tj da li u cartu ostaje samo ovaj 1 porizvod koji smo simulirali
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity : 1,
      deliveryOptionId : '1'
    }]));
  })
});

describe('test suite : updateDeliveryOption()',() => {

  beforeEach(() => {
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 2,
        deliveryOptionId: '1'
      },{
        productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity : 1,
        deliveryOptionId: '2'
      }])
    });
    loadFromStorage();
  });
  

  it('update delivery option od product in the cart',() => {
    
    updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6','3');

    expect (cart[0].deliveryOptionId).toEqual('3');
    expect (cart.length).toEqual(2);
    expect (localStorage.setItem).toHaveBeenCalledTimes(1);
    expect (localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity : 2,
      deliveryOptionId: '3'
    },{
      productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity : 1,
      deliveryOptionId: '2'
    }]));
  });

  it('updates delivery option of product that is not in the cart',() => {
    
    updateDeliveryOption('ne-postojeci-id','3');

    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[1].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect (cart[0].deliveryOptionId).toEqual('1');
    expect (cart[1].deliveryOptionId).toEqual('2');
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

  it('it does nothing if delivery option does not exist',() => {
    
    updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6','4');

    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[1].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect (cart[0].deliveryOptionId).toEqual('1');
    expect (cart[1].deliveryOptionId).toEqual('2');
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })
});