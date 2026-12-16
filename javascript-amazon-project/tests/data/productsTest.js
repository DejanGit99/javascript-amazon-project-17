import { getProduct,products } from "../../data/products.js";

describe ('is function getProduct working propperly',() => {

  it('is returning matchingProduct for first product', () => {
    let matchingProduct = products[0]

    expect(getProduct('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')).toEqual(matchingProduct);
    expect(products[0].id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(products[0].image).toEqual('images/products/athletic-cotton-socks-6-pairs.jpg');
    expect(products[0].rating.stars).toEqual(4.5);
  })

  it('is returning matchingProduct for all products',() => {
    products.forEach((product) => {
      expect(getProduct(product.id)).toEqual(product);
      expect(getProduct(product.id).length).toEqual(product.length);
    });
  })
})