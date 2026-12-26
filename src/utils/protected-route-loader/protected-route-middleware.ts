import protectedRouteLoader from './protected-route-loader';

// runs before any loader of the routes below it, so none of them fetches without a token
const protectedRouteMiddleware = () => {
    protectedRouteLoader();
};

export default protectedRouteMiddleware;
