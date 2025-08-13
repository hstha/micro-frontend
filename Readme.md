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

Note the user don't have to visit different sites to view the product listing page and shopping cart page but a single site which loads both the apps in it. Thus there will be a container app which decides when and where to show each micro frontend apps.

![How user view micro frontend apps](./assets/how-user-views-micro-frontend-apps.png "How user view micro frontend apps")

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

## Integration

Integration is the process of assembling different micro front ends into a single app say container.

The container (shell application) can be build using any framework like angular, react, etc. The shell application can be a single page application (SPA) or a traditional web application.

### Ways to implement Micro Frontend Architecture

There are several ways to implement micro frontend architecture:

1. **Container Application (Server-side integration)**:
   `TODO: Add notes`

2. **Runtime Integration (Client-side integration)**:
   - Micro frontend are loaded and mounted dynamically at runtime.
   - After the container (shell application) gets loaded in the browser, it gets access to required apps when the user visits a specific page or section of a app.

   ### One of the ways to implement runtime integration

    Step 1: Engineering team(s) develops the app(s)
    Step 2: It deploys the app(s) as into a some static url (say <https://xyz.com/feature-1.js>)
    Step 3: When user navigates to the app (say <https://xyz.com>), container app get loaded
    Step 4: The container app than fetches the required app and executes it when user tries to visit certain page or section.

   ### Props of runtime integration

    - Micro frontend apps can be deployed independently at any time without redeploying the container.
    - Different versions of micro frontend apps can be deployed and container can decide which one to use.

   ### Cons of runtime integration

    - Tooling + setup is far more complicated.

3. **Build-time Integration (Compile-time Integration)**:
   - Components are combined during the build process.
   - The shell application can use a some tool to combine the micro frontend or install the apps as dependencies.
   - Before the container get loaded in the browser, it has access to all the apps.

   ### One of the ways to implement build-time integration

   Step 1: Engineering team(s) develops the app(s)
   Step 2: It deploys the app(s) as npm package
   Step 3: Team in charge of shell application install that app(s) as a dependency
   Step 4: Container team builds their app
   Step 5: Output bundle that includes all the required code

   ### Pros of build-time integration

      - Easy to setup and understand

   ### Cons of build-time integration

      - Container has to be re-deployed every time any one of the micro frontend app is updated.
      - Tempting to tightly couple the Container and micro frontend apps together.

Each of these approaches has its own advantages and disadvantages. The choice of approach depends on the specific requirements of the application.

### Problem faced:

#### Routing between different micro frontend apps
Handling routing between micro frontend apps is quite tidious. There is container which has multiple frontend apps. Each app can has their own implementation of routing logic.

Routing libraries decide what content to show on the screen. Routing can be handled in two ways:
- History: Object to get and set the current path the user is visting
- Router: Shows different contnet based on the current path

If we are using history than routing is handled in three ways:
1. Browser History: Looks at the path portion of the url, everything after the domain, to figure out what the current path is.
2. Hash History: Loos at everything after the '#' in the URL to figure out the current path
3. Memory or Abstract History: Keep track of the current path in memory. Here a history object stores the current path that a user is visiting inside of memory or essentally inside of our code. Thus there is no kind of visual indication of what path a user is visiting. A abstract or memory history is not gonna use the address in the address bar in any way to figure out what the user is currently visiting inside of your app.

In practice, a Browser history is used inside container and memory history is used inside sub app.
When clicking the hyperlink, the navigation is propagated to the nearest navigation handler.

Even if we implemented the routing logic in the individual apps, the navigation might not work as expected because the apps might not be aware of the navigation(s) that the user is doing.
For example, if the user clicks a link of a sub app than the navigation is handled by nearest navigation handler, say the sub app, the container won't even know that navigation has occured. Similarly, if the user clicks the link of a container than the navigation is handled by container navigation handler, other app(s) won't even know.
The solution is to let all the apps know that navigation has occured, and depending upon the navigation value, the individual app can decided whether or not they want to act upon it.

#### Handling css between different micro frontend apps
