import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import {
    mockCountryData,
    mockLanguageData,
    mockLanguagesList,
} from '../../../__mocks__/data/info-mock.data';
import { mockedAxios } from '../../../utils/test-setups';
import { renderWithWrapper } from '../../../utils/test-wrapper';
import { PersonalProfileFormView } from './personal-profile-form-view';
import { type PersonalProfileFormType } from './personal-profile-form.types';
import { usePersonalProfileForm } from './use-personal-profile-form';

const Harness = ({ values }: { values?: PersonalProfileFormType }) => (
    <PersonalProfileFormView {...usePersonalProfileForm(values)} />
);

const renderView = (values?: PersonalProfileFormType) =>
    renderWithWrapper(<Harness values={values} />);

const filled: PersonalProfileFormType = {
    displayName: 'Alex Taylor',
    professionalHeadline: 'Full-stack developer',
    description: 'I build modern, responsive web applications.',
    country: mockCountryData(),
    phoneNumber: '0412345678',
    languages: [mockLanguageData(), mockLanguageData({ language: 'Nepali', code: 'ne' })],
};

describe('PersonalProfileFormView, Unit Test', () => {
    test('When rendered, Then every field should be reachable by its label', () => {
        renderView();

        [/display name/i, /professional headline/i, /description/i, /country/i, /phone number/i]
            .map((label) =>
                screen.getByRole(/country/i.test(label.source) ? 'combobox' : 'textbox', {
                    name: label,
                }),
            )
            .forEach((field) => expect(field).toBeInTheDocument());
        expect(screen.getByRole('combobox', { name: /languages/i })).toBeInTheDocument();
        expect(screen.getByText('Why do we need this?')).toBeInTheDocument();
        expect(screen.getByRole('progressbar', { name: 'Profile completion' })).toHaveAttribute(
            'aria-valuenow',
            '0',
        );
    });

    test('When filled, Then it should show the counters, tick and languages', () => {
        renderView(filled);

        expect(screen.getByText('11/100')).toBeInTheDocument();
        expect(screen.getByText('20/120')).toBeInTheDocument();
        expect(screen.getByText('44/600')).toBeInTheDocument();
        expect(screen.getByTestId('CheckIcon')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Nepali' })).toBeInTheDocument();
    });

    test('When the display name is typed, Then the counter should follow', () => {
        renderView();

        fireEvent.change(screen.getByRole('textbox', { name: /display name/i }), {
            target: { value: 'Alex' },
        });

        expect(screen.getByText('4/100')).toBeInTheDocument();
    });

    test('When a language chip is deleted, Then it should disappear', () => {
        renderView(filled);

        fireEvent.keyUp(screen.getByRole('button', { name: 'Nepali' }), { key: 'Delete' });

        expect(screen.queryByRole('button', { name: 'Nepali' })).not.toBeInTheDocument();
    });

    test('When languages are picked, Then the list stays open without the picked ones', async () => {
        mockedAxios.get.mockResolvedValue({ data: { data: mockLanguagesList() } });
        renderView();

        fireEvent.keyDown(screen.getByRole('combobox', { name: /languages/i }), {
            key: 'ArrowDown',
        });
        fireEvent.click(await screen.findByRole('option', { name: 'English' }));

        expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: 'English' })).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('option', { name: 'French' }));

        expect(screen.getByRole('button', { name: 'French' })).toBeInTheDocument();
    });
});
