import { mount } from 'auth/AuthApp';
import React from "react";
import { useHistory } from "react-router-dom";

const AuthApp = () => {
    const ref = React.useRef(null);
    const history = useHistory();

    React.useEffect(() => {
        if (!ref.current) return;

        const { onParentNavigate } = mount(ref.current, {
            initialPath: history.location.pathname,
            onNavigate: ({ pathname: nextPathname }) => {
                const { pathname } = history.location;

                // To prevent infinite trigger of history between auth app and container
                if (pathname === nextPathname) return;

                history.push(nextPathname);
            }
        });

        history.listen(onParentNavigate);
    }, []);

    return (<div ref={ref} />);
}

export default AuthApp;
