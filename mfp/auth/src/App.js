import { StylesProvider, createGenerateClassName } from '@material-ui/core/styles';
import React from 'react';
import { Route, Router, Switch } from 'react-router-dom';

import Signin from './components/Signin';
import SignUp from './components/SignUp';

const genereateClassName = createGenerateClassName({
    productionPrefix: 'auth',
});

const App = ({ history }) => {
    return (
        <React.Fragment>
            <div>
                <StylesProvider generateClassName={genereateClassName}>
                    <Router history={history}>
                        <Switch>
                            <Route path="/auth/signin" component={Signin} />
                            <Route path="/auth/signup" component={SignUp} />
                        </Switch>
                    </Router>
                </StylesProvider>
            </div>
        </React.Fragment>
    )
}

export default App;
