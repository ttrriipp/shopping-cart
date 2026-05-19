import App from "./App";
import ErrorPage from "./ErrorPage";
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Home from './pages/Home';

const routes = [
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "/shop",
                element: <Shop />,
            },
            {
                path: "/cart",
                element: <Cart />,
            },
        ]
    },
];

export default routes;
