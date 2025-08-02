# Micro frontend

## Monolithic and Micro frontend

Let's consider we are building some king of e-commerce application which contains of two features like `product` and `shopping cart`. We have certain logic to list product and shopping cart items.

![Product and Shopping listing page](./assets/two-pages.png "Pages of our application")

Let's say we are building this application with the classic approach where we have one single app which consist of these two features built using any framework you like. They might have bunch of code for listing out the product and shopping cart and certain logic to list product into shopping cart when adding to it. Such type of application is know as **Monolithic Application**.

![Application architecture](./assets/monolithic-single-page-application.png "Monolithic Application")

Now if we want to turn this app into micro frontend app, where find two distinct features say `product` and `shopping cart`.

![Product and Shopping cart features](./assets/major-features.png "Major Features")

After identifying these two features, we can then split them into their own separate code base. So now we can have all the code related for our product listing inside of one application created in any programming language or framework of your choice and we can have all the code related for our shopping cart inside another totally separate application created in any programming language or framework of your choice.

![Micro frontend application](./assets/monolithic-single-page-application.png "Micro frontend")

Now when we separate the monolithic app into micro frontend, one of the major problem the we face is communication between feature like, when we click "Add to Cart" button in product listing page, we need to show that product into shopping cart page. In micro frontend, we prevent direct communication between two distinct projects or apps.

![Prevent communication between apps](./assets/monolithic-single-page-application.png "Prevent direct communication between two different apps")

To achieve this we make the app (`say product listing application`) some kind of request to an api of another app (`say shopping cart listing application`) that manages all the data inside the users' shopping cart. So now when user loads the shopping cart, the shopping cart app will make the request to the same api which manages shopping cart data for that user. This prevents the direct communication between two features.

![Communication between apps](./assets/communicaiton-between-app-in-micro-frontend.png "How communication should be made between two apps in micro frontend")
