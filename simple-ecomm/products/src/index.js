// When we share the module or package with other micro front ends, the shared dependencies are loaded asynchronously which might break our application.
// Similar to the container, we create a bootstrap file to load the application.
// This allows for all the required dependencies to be loaded synchronously, ensuring that the application is ready.
import('./bootstrap');
