import { StylesProvider, createGenerateClassName } from "@material-ui/core/styles";
import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';

import Header from './components/Header';
import Progress from "./components/Progress";

const LazyAuthApp = React.lazy(() => import('./components/AuthApp'));
const LazyMarketingApp = React.lazy(() => import('./components/MarketingApp'));

const generateClassName = createGenerateClassName({
    productionPrefix: 'container',
});

const App = () => {
    return (
        <BrowserRouter>
            <StylesProvider generateClassName={generateClassName}>
                <React.Fragment>
                    <Header />

                    <Switch>
                        <React.Suspense fallback={<Progress />}>
                            <Route path="/auth" component={LazyAuthApp} />
                            <Route path="/" component={LazyMarketingApp} />
                        </React.Suspense>
                    </Switch>
                </React.Fragment>
            </StylesProvider>
        </BrowserRouter>
    )
}

export default App;
