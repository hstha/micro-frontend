import { mount as cardShowMount } from 'carts/CartShow';
import { mount as productListMount } from 'products/ProductsList';

const myProducts = document.getElementById('my-products');
const myCarts = document.getElementById('my-carts');

if (myProducts) {
    productListMount(myProducts);
}

if (myCarts) {
    cardShowMount(myCarts);
}

console.log('Container is running');
