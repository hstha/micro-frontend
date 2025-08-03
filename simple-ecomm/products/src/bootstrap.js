import faker from 'faker';

const mount = (el) => {
    let products = '';

    for (let i = 0; i < 5; i++) {
        const name = faker.commerce.productName();
        products += `<div>${name}</div>`;
    }

    el.innerHTML = products;
};

// We have two scenarios. The main advantage of micro front ends is that we can develop the application in isolation, meaning we can run this code in isolation.
// When running the code in isolation, we have a DOM element with an id say 'dev-products' where we can mount or load our products component.
// But when we run this code in production or with host application (container), it is not guaranteed that we have the same DOM element. So we have to write the code in such a way that it can be mounted to any DOM element passed to it.

// Scenario 1: We are running this code in isolation
// Since we are the developer of this app, we know that there is a DOM element with id 'dev-products' where we can mount our products component.

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.querySelector('#dev-products');

    if (devRoot) {
        mount(devRoot);
    }
}

// Scenario 2: We are running this code in production or with host application (container)
// In this case, we will not have a DOM element with id 'dev-products', so we will not mount the products component automatically.
// Instead, we will export the mount function so that the host application can call it with the DOM element where it wants to mount the products component.

export { mount };
