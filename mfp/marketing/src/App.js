import { StylesProvider, createGenerateClassName } from '@material-ui/core/styles';
import React from 'react';
import { Route, Router, Switch } from 'react-router-dom';

import Landing from './components/Landing';
import Pricing from './components/Pricing';

const genereateClassName = createGenerateClassName({
    productionPrefix: 'marketing',
});

const App = ({ history }) => {
    return (
        <React.Fragment>
            <div>
                <StylesProvider generateClassName={genereateClassName}>
                    <Router history={history}>
                        <Switch>
                            <Route path="/" exact component={Landing} />
                            <Route path="/pricing" component={Pricing} />
                        </Switch>
                    </Router>
                </StylesProvider>
            </div>
        </React.Fragment>
    )
}

export default App;
