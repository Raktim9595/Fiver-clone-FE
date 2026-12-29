import type { Meta, StoryObj } from '@storybook/react-vite';
import { QueryClientProvider } from '@tanstack/react-query';
import { Box } from '@mui/material';
import { type FieldErrors } from 'react-hook-form';
import { mockCountryData, mockLanguageData } from '../../../__mocks__/data/info-mock.data';
import { getCountriesHandler } from '../../../__mocks__/handlers/countries.handlers';
import { getLanguagesHandler } from '../../../__mocks__/handlers/language.handlers';
import { queryClient } from '../../../utils/query-client';
import { PersonalProfileFormView } from './personal-profile-form-view';
import { type PersonalProfileFormType } from './personal-profile-form.types';
import { usePersonalProfileForm } from './use-personal-profile-form';

type StoryWrapperProps = {
    defaultValues?: PersonalProfileFormType;
    errors?: FieldErrors<PersonalProfileFormType>;
};

const filledValues: PersonalProfileFormType = {
    displayName: 'Alex Taylor',
    professionalHeadline: 'Full-stack developer',
    description: 'I build modern, responsive web applications.',
    country: mockCountryData(),
    phoneNumber: '0412345678',
    languages: [mockLanguageData(), mockLanguageData({ language: 'Nepali', code: 'ne' })],
};

const StoryWrapper = ({ defaultValues, errors }: StoryWrapperProps) => {
    const props = usePersonalProfileForm(defaultValues);

    return (
        <QueryClientProvider client={queryClient}>
            <Box sx={{ p: { xs: '1rem', md: '2rem' } }}>
                <PersonalProfileFormView {...props} errors={errors ?? props.errors} />
            </Box>
        </QueryClientProvider>
    );
};

const meta = {
    component: PersonalProfileFormView,
    title: 'Pages/SellerOnboardingPage/PersonalProfileForm',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
        msw: {
            handlers: [getCountriesHandler, getLanguagesHandler],
        },
    },
} satisfies Meta<typeof PersonalProfileFormView>;

export default meta;

type Story = StoryObj<typeof PersonalProfileFormView>;

export const Empty: Story = {
    render: () => <StoryWrapper />,
};

export const Filled: Story = {
    render: () => <StoryWrapper defaultValues={filledValues} />,
};

export const WithErrors: Story = {
    render: () => (
        <StoryWrapper
            errors={{
                displayName: { type: 'required', message: 'Display name is required' },
                professionalHeadline: {
                    type: 'required',
                    message: 'Professional headline is required',
                },
                description: { type: 'required', message: 'Description is required' },
                country: { type: 'required', message: 'Country is required' },
                phoneNumber: { type: 'pattern', message: 'Enter 10 digits, starting with 0' },
                languages: { type: 'min', message: 'Add at least one language' },
            }}
        />
    ),
};
