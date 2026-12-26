import { createBrowserRouter } from 'react-router';
import { SignUpPage } from '../../pages/signup-page';
import { LoginPage } from '../../pages/login-page';
import { ProfilePage } from '../../pages/profile-page';
import { protectedRouteMiddleware } from '../protected-route-loader';
import { ProtectedLayout } from '../../components/protected-layout';
import { publicOnlyLoader } from '../public-only-loader';
import HomePageView from '../../pages/home-page/home-page-view';
import { RootLayout } from '../../root-layout';
import { PATH } from './paths';
import { BecomeASellerPage } from '../../pages/become-a-seller-page';
import {
    SellerOnboardingPage,
    sellerOnboardingLoader,
    SellerOnboardingError,
} from '../../pages/seller-onboarding-page';

import { LoadingView } from '../../components/loading';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: HomePageView,
            },
            {
                middleware: [protectedRouteMiddleware],
                Component: ProtectedLayout,
                children: [
                    {
                        path: PATH.PROFILE,
                        Component: ProfilePage,
                    },
                    {
                        path: PATH.SELLER_APPLICATION.ROOT,
                        Component: BecomeASellerPage,
                    },
                    {
                        path: PATH.SELLER_APPLICATION.ONBOARDING,
                        Component: SellerOnboardingPage,
                        loader: sellerOnboardingLoader,
                        // without this, changing ?step= would rerun the loader and jump back to the saved step
                        shouldRevalidate: ({ currentParams, nextParams }) =>
                            currentParams.id !== nextParams.id,
                        HydrateFallback: LoadingView,
                        ErrorBoundary: SellerOnboardingError,
                    },
                ],
            },
        ],
    },
    {
        loader: publicOnlyLoader,
        children: [
            {
                path: '/signup',
                Component: SignUpPage,
            },
            {
                path: '/login',
                Component: LoginPage,
            },
        ],
    },
]);
