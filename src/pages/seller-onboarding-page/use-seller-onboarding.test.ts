import { act, renderHook } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, test } from 'vitest';
import { mockNavigate } from '../../utils/test-setups';
import { useSellerOnboarding } from './use-seller-onboarding';

const renderOnboardingHook = (url = '/seller-application/application-id') => {
    let router!: ReturnType<typeof createMemoryRouter>;

    const wrapper = ({ children }: { children: ReactNode }) => {
        router ??= createMemoryRouter([{ path: '/seller-application/:id', element: children }], {
            initialEntries: [url],
        });
        return createElement(RouterProvider, { router });
    };

    const hook = renderHook(() => useSellerOnboarding(), { wrapper });

    return { ...hook, getSearch: () => router.state.location.search };
};

describe('useSellerOnboarding, Unit Test', () => {
    test('When the url has a step, Then it should return it', () => {
        const { result } = renderOnboardingHook('/seller-application/application-id?step=review');

        expect(result.current.activeStepId).toBe('review');
    });

    test('When called handleStepChange, Then it should put the step in the url', () => {
        const { result, getSearch } = renderOnboardingHook();

        act(() => result.current.handleStepChange('professional'));

        expect(getSearch()).toBe('?step=professional');
        expect(result.current.activeStepId).toBe('professional');
    });

    test('When called handleExit, Then it should leave onboarding', () => {
        const { result } = renderOnboardingHook();

        act(() => result.current.handleExit());

        expect(mockNavigate).toHaveBeenCalledWith('/seller-application');
    });
});
