import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

const mount = (el) => {
    console.log('Bootstrapping Marketing App');

    ReactDOM.render(
        <React.Fragment>
            <App />
        </React.Fragment>,
        el
    );
}

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.querySelector('#_dev-marketing-root');
    if (devRoot) {
        mount(devRoot);
    }
}

export { mount };
