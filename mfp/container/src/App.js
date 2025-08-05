import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import MarketingApp from './components/MarketingApp';

const App = () => {
    return (
        <BrowserRouter>
            <React.Fragment>
                <Header />
                <MarketingApp />
            </React.Fragment>
        </BrowserRouter>
    )
}

export default App;
