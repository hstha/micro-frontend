import { StylesProvider, createGenerateClassName } from "@material-ui/core/styles";
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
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
                </React.Fragment>
            </StylesProvider>
        </BrowserRouter>
    )
}

export default App;
