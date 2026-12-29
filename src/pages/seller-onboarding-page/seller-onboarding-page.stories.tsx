import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { QueryClientProvider } from '@tanstack/react-query';
import { getCountriesHandler } from '../../__mocks__/handlers/countries.handlers';
import { getLanguagesHandler } from '../../__mocks__/handlers/language.handlers';
import { queryClient } from '../../utils/query-client';
import { SellerOnboardingPageView } from './seller-onboarding-view';
import { SellerOnboardingStepIds } from './seller-onboarding-page.types';

const meta = {
    title: 'Pages/SellerOnboardingPage',
    component: SellerOnboardingPageView,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
        msw: {
            handlers: [getCountriesHandler, getLanguagesHandler],
        },
    },
    decorators: [
        (Story) => (
            <QueryClientProvider client={queryClient}>
                <Story />
            </QueryClientProvider>
        ),
    ],
    args: {
        activeStepId: 'personal',
        handleStepChange: fn(),
        handleExit: fn(),
    },
} satisfies Meta<typeof SellerOnboardingPageView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const PersonalStep: Story = {};

export const ProfessionalStep: Story = {
    args: { activeStepId: SellerOnboardingStepIds.PROFESSIONAL },
};

export const ReviewStep: Story = {
    args: { activeStepId: SellerOnboardingStepIds.REVIEW },
};
