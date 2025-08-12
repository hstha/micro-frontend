import { StylesProvider, createGenerateClassName } from "@material-ui/core/styles";
import { createBrowserHistory } from 'history';
import React from 'react';
import { Redirect, Route, Router, Switch } from 'react-router-dom';

import { useEffect } from "react";
import Header from './components/Header';
import Progress from "./components/Progress";

const LazyAuthApp = React.lazy(() => import('./components/AuthApp'));
const LazyMarketingApp = React.lazy(() => import('./components/MarketingApp'));
const LazyDashboardApp = React.lazy(() => import('./components/DashboardApp'));

const generateClassName = createGenerateClassName({
    productionPrefix: 'container',
});
const history = createBrowserHistory();

const App = () => {
    const [isSignedIn, setIsSignedIn] = React.useState(false);

    useEffect(() => {
        if (isSignedIn) {
            history.push('/dashboard');
        }
    }, [isSignedIn])

    return (
        <Router history={history}>
            <StylesProvider generateClassName={generateClassName}>
                <React.Fragment>
                    <Header signedIn={isSignedIn} onSignOut={() => setIsSignedIn(false)} />

                    <Switch>
                        <React.Suspense fallback={<Progress />}>
                            <Route path="/auth">
                                <LazyAuthApp onSignIn={() => setIsSignedIn(true)} />
                            </Route>

                            <Route path="/dashboard">
                                {!isSignedIn && <Redirect to="/" />}
                                <LazyDashboardApp />
                            </Route>

                            <Route path="/" component={LazyMarketingApp} />
                        </React.Suspense>
                    </Switch>
                </React.Fragment>
            </StylesProvider>
        </Router>
    )
}

export default App;
