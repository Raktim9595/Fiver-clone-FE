import { fireEvent, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, test } from 'vitest';
import { mockNavigate } from '../../utils/test-setups';
import { renderWithWrapper } from '../../utils/test-wrapper';
import SellerOnboardingPage from './seller-onboarding';

const renderPage = (step: string) => {
    const router = createMemoryRouter(
        [{ path: '/seller-application/:id', element: <SellerOnboardingPage /> }],
        { initialEntries: [`/seller-application/application-id?step=${step}`] },
    );
    renderWithWrapper(<RouterProvider router={router} />);

    return { getSearch: () => router.state.location.search };
};

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('SellerOnboardingPage, Unit Test', () => {
    test('When Continue is clicked, Then each next step should be put in the url', () => {
        const { getSearch } = renderPage('personal');

        click('Continue');
        expect(getSearch()).toBe('?step=professional');

        click('Continue');
        expect(getSearch()).toBe('?step=review');
    });

    test('When Back is clicked on a later step, Then it should go to the previous step', () => {
        const { getSearch } = renderPage('review');

        click('Back');

        expect(getSearch()).toBe('?step=professional');
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    test.each([
        ['Back', 'personal'],
        ['Exit', 'review'],
    ])('When %s is clicked at %s, Then it should leave onboarding', (name, step) => {
        renderPage(step);

        click(name);

        expect(mockNavigate).toHaveBeenCalledWith('/seller-application');
    });
});
