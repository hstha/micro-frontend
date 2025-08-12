import { mount } from "dashboard/DashboardApp";
import React, { useEffect } from "react";

const DashboardApp = () => {
    const ref = React.useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        mount(ref.current)
    }, []);

    return <div ref={ref} />;
}

export default DashboardApp;
