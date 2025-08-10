'use strict';

import Header from '@layouts/Header';
import Main from '@layouts/Main';
import Footer from '@layouts/Footer';

export default ({ children }) => {
    return (
        <>
            <Header />
            <Main>{children}</Main>
            <Footer />
        </>
    );
};
