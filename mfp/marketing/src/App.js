import { StylesProvider, createGenerateClassName } from '@material-ui/core/styles';
import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';

import Landing from './components/Landing';
import Pricing from './components/Pricing';

const genereateClassName = createGenerateClassName({
    productionPrefix: 'marketing',
});

const App = () => {
    return (
        <React.Fragment>
            <div>
                <StylesProvider generateClassName={genereateClassName}>
                    <BrowserRouter>
                        <Switch>
                            <Route path="/" exact component={Landing} />
                            <Route path="/pricing" component={Pricing} />
                        </Switch>
                    </BrowserRouter>
                </StylesProvider>
            </div>
        </React.Fragment>
    )
}

export default App;
