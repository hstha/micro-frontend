import { StylesProvider, createGenerateClassName } from "@material-ui/core/styles";
import React from 'react';
import { BrowserRouter } from 'react-router-dom';

import AuthApp from "./components/AuthApp";
import Header from './components/Header';
import MarketingApp from './components/MarketingApp';

const generateClassName = createGenerateClassName({
    productionPrefix: 'container',
});

const App = () => {
    return (
        <BrowserRouter>
            <StylesProvider generateClassName={generateClassName}>
                <React.Fragment>
                    <Header />
                    <MarketingApp />
                    <AuthApp />
                </React.Fragment>
            </StylesProvider>
        </BrowserRouter>
    )
}

export default App;
