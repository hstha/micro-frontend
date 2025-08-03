import { mount } from 'marketing/MarketingApp';
import React from 'react';
import MarketingApp from './components/MarketingApp';

console.log(mount);

const App = () => {
    return (
        <React.Fragment>
            <h1>Container is loaded</h1>

            <hr />

            <MarketingApp />
        </React.Fragment>
    )
}

export default App;
