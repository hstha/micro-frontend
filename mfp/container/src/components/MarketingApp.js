import { mount } from 'marketing/MarketingApp';
import React from 'react';

const MarketingApp = () => {
    const ref = React.useRef(null);

    React.useEffect(() => {
        if (!ref.current) return;

        mount(ref.current);
    }, []);

    return (<div ref={ref} />);
}

export default MarketingApp;
