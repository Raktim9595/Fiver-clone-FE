import { type LoaderFunctionArgs } from 'react-router';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { mockSellerApplicationData } from '../../../__mocks__/data/become-a-seller-mock.data';
import { queryClient } from '../../../utils/query-client';
import { mockedAxios } from '../../../utils/test-setups';
import sellerOnboardingLoader from './seller-onboarding-loader';

const mockApplicationStep = (currentStep: string) => {
    const application = mockSellerApplicationData({ id: 'application-id', currentStep });
    mockedAxios.get.mockResolvedValue({ data: { data: application } });
    return application;
};

const load = (search = '') =>
    sellerOnboardingLoader({
        params: { id: 'application-id' },
        request: new Request(`http://localhost/seller-application/application-id${search}`),
    } as unknown as LoaderFunctionArgs);

beforeEach(() => {
    queryClient.clear();
});

afterEach(() => {
    vi.useRealTimers();
});

describe('sellerOnboardingLoader, Unit Test', () => {
    test.each([
        ['', 'PERSONAL_PROFILE', 'personal'],
        ['', 'PROFESSIONAL_PROFILE', 'professional'],
        ['?step=review', 'PROFESSIONAL_PROFILE', 'professional'],
        ['', 'REVIEW', 'review'],
        ['', 'ONBOARDING_COMPLETE', 'review'],
        ['', 'UNKNOWN', 'personal'],
    ])('When opened with "%s" at %s, Then it should redirect to %s', async (search, step, id) => {
        mockApplicationStep(step);

        const result = (await load(search)) as Response;

        expect(result.headers.get('Location')).toBe(
            `/seller-application/application-id?step=${id}`,
        );
    });

    test('When the url already has the saved step, Then it should return the application', async () => {
        const application = mockApplicationStep('REVIEW');

        const result = await load('?step=review');

        expect(result).toStrictEqual(application);
        expect(mockedAxios.get).toHaveBeenCalledWith(
            'http://raktim-backend:8080/api/seller-application/application-id',
        );
    });

    test('When run again straight after redirecting, Then it should not fetch twice', async () => {
        mockApplicationStep('PERSONAL_PROFILE');

        await load();
        await load('?step=personal');

        expect(mockedAxios.get).toHaveBeenCalledTimes(1);
    });

    test('When run again later, Then it should fetch the latest application', async () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        mockApplicationStep('PERSONAL_PROFILE');
        await load('?step=personal');

        vi.setSystemTime(Date.now() + 6000);
        await load('?step=personal');

        expect(mockedAxios.get).toHaveBeenCalledTimes(2);
    });

    test('When the fetch fails, Then it should throw for the error boundary', async () => {
        const error = new Error('Not found');
        mockedAxios.get.mockRejectedValue(error);

        await expect(load()).rejects.toBe(error);
    });
});
