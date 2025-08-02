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

## What is micro frontend?

Micro frontend is an architectural style for building complex applications by breaking the application into smaller, independent and manageable pieces. Each pice can be developed, tested and deployed autonomously by different teams, potentially using different technologies and frameworks. These independent parts are then composed into single cohesive user interface.

> Think of it like microservices, but for the frontend. Each micro frontend is a self-contained application that can be developed, tested, and deployed independently.

## Advantages

- **Independent development and deployment**: Each micro frontend can be developed, tested, and deployed independently. This makes it easier to manage and scale the application. Teams can work on their respective micro frontend without affecting the rest of the application which leads to faster development cycles and more frequent releases.

- **Technology flexibility**: Each micro frontend can use a different technology stack. This allows organizations to choose the best technology for each micro frontend. This also allows organizations to choose the best technology for each micro frontend.

- **Team autonomy**: Each micro frontend can be developed by a different team. This allows organizations to structure teams around business domains or features rather than technical layers. This also allows organizations to structure teams around business domains or features rather than technical layers.

- **Scalability and maintainability**: Each micro frontend can be scaled independently. This makes it easier to manage and scale the application. Teams can scale their micro frontend without affecting the rest of the application.

- **Resilience**: Each micro frontend can be isolated from failures. This makes it easier to manage and scale the application. Teams can isolate their micro frontend from failures without affecting the rest of the application.

![Advantage of micro frontend](./assets/advantage-of-micro-frontend.png "Advantage of micro frontend")

## The industry problems that let to Micro Frontend Architecture

The micro frontend architecture emerged as a response to several significant challenges that organizations were facing with traditional frontend development approaches. These problems became particularly acute as web applications grew in size and complexity.

**Key industry problems that let to Micro Frontend Architecture**:

1. **Monolithic Frontend Scaling Issues**: As frontend applications grew larger, the monolithic codebase became increasingly difficult to maintain. Large teams working on the same codebase let to merge conflicts, coordination challenges and slower development cycles.

2. **Backend Microservice Mismatch**: Many organizations had successfully adopted microservices for their backend, but were still using monolithic frontend. This created an architectural disconnect where backend teams could work independently, but frontend teams were still tightly coupled.

3. **Technology Evolution Challenges**: The rapid evolution of frontend frameworks and libraries made it difficult for large applications to stay current. Upgrading a large monolithic frontend to a new framework version or adopting new technologies was risky and time consuming.

4. **Team Autonomy Limitations**: Organizations wanted to structure teams around business domains or features rather than technical layers, but monolithic frontend made this difficult to achieve in practice.

5. **Deployment Bottlenecks**: Even small changes to monolithic frontend required rebuilding and redeploying the entire application, creating deployment bottlenecks and increasing the risk of each release. Similarly comprehensive testing is required for each deployment since changes in one area could potentially affect the entire application. Moreover when issue occur, rolling back affects the entire application, not just the problematic feature.

6. **Organizational Scaling**: As organizations grows more development teams are added. The new developers need to understand the entire codebase before they can contribute effectively. This makes it difficult to onboard new developers. Similarly, experimentation becomes risky when changes could affect the entire application, limiting innovation.

Micro frontend addressed these challenges by applying the same principles that made microservices successful on the backend to frontend development.
