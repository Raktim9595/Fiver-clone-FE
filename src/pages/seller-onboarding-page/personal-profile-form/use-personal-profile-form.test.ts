import { act, renderHook } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import { mockCountryData, mockLanguageData } from '../../../__mocks__/data/info-mock.data';
import { personalProfileFormInitialValues } from './personal-profile-form.types';
import { usePersonalProfileForm } from './use-personal-profile-form';

const validValues = {
    displayName: 'Alex Taylor',
    professionalHeadline: 'Full-stack developer',
    description: 'I build modern, responsive web applications.',
    country: mockCountryData(),
    phoneNumber: '0412345678',
    languages: [mockLanguageData()],
};

const submit = async (values: typeof validValues) => {
    const { result } = renderHook(() => usePersonalProfileForm(values));
    const onValid = vi.fn();
    const onInvalid = vi.fn();

    await act(async () => {
        await result.current.handleSubmit(onValid, onInvalid)();
    });

    return { onValid, onInvalid };
};

describe('usePersonalProfileForm, Unit Test', () => {
    describe('When rendered without values', () => {
        test('Then it should start empty with no progress', () => {
            const { result } = renderHook(() => usePersonalProfileForm());

            expect(result.current.values).toEqual(personalProfileFormInitialValues);
            expect(result.current.completionPercentage).toBe(0);
        });
    });

    describe('When submitted', () => {
        test('And every field is valid, Then it should pass validation', async () => {
            const { onValid, onInvalid } = await submit(validValues);

            expect(onValid).toHaveBeenCalledOnce();
            expect(onInvalid).not.toHaveBeenCalled();
        });

        test.each([
            ['displayName', ''],
            ['displayName', 'a'.repeat(101)],
            ['professionalHeadline', ''],
            ['professionalHeadline', 'a'.repeat(121)],
            ['description', ''],
            ['description', 'a'.repeat(601)],
            ['country', null],
            ['phoneNumber', '412345678'],
            ['languages', []],
        ])('And %s is %j, Then that field should be rejected', async (field, value) => {
            const { onValid, onInvalid } = await submit({ ...validValues, [field]: value });

            expect(onValid).not.toHaveBeenCalled();
            expect(Object.keys(onInvalid.mock.calls[0][0] as object)).toEqual([field]);
        });
    });

    describe('When saved values arrive after the first render', () => {
        test('Then the form should be filled with them', () => {
            const { result, rerender } = renderHook((saved?: typeof validValues) =>
                usePersonalProfileForm(saved),
            );
            expect(result.current.values).toEqual(personalProfileFormInitialValues);

            rerender(validValues);

            expect(result.current.values).toEqual(validValues);
        });
    });
});
