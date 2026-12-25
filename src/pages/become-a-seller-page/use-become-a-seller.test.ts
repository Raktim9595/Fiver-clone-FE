import { beforeEach, describe, expect, test, vi } from 'vitest';
import { renderHookWithWrapper } from '../../utils/test-wrapper';
import { useBecomeASeller } from './use-become-a-seller';
import {
    mockedAxios,
    mockNavigate,
    mockShowNotification,
    mockUseOutletContext,
} from '../../utils/test-setups';
import { mockUserDataFromServer } from '../../__mocks__/data/user-mock.data';
import { act, waitFor } from '@testing-library/react';
import { mockSellerApplicationData } from '../../__mocks__/data/become-a-seller-mock.data';

const userId = 'random-user-id';
const mockUser = mockUserDataFromServer({
    id: userId,
});

beforeEach(() => {
    vi.clearAllMocks();
    mockUseOutletContext.mockReturnValue({
        user: {
            data: mockUser,
        },
    });
});

describe('Given useBecomeASeller hook, Unit Test', () => {
    describe('When rendered', () => {
        test('Then it should return proper values', () => {
            mockUseOutletContext.mockReturnValue({
                user: {
                    data: undefined,
                },
            });
            const { result } = renderHookWithWrapper(() => useBecomeASeller());

            expect(result.current).toEqual({
                handleStartOnboarding: expect.any(Function),
                handleSaveForLater: expect.any(Function),
            });
        });
    });

    describe('When called handleStartOnboarding', () => {
        describe('And it is a success', () => {
            test('Then it should start the new seller application and redirect to the proper flow', async () => {
                mockedAxios.post.mockResolvedValue({
                    data: {
                        data: mockSellerApplicationData({ id: 'new-application-id' }),
                    },
                });

                const { result } = renderHookWithWrapper(() => useBecomeASeller());

                act(() => {
                    result.current.handleStartOnboarding();
                });

                await waitFor(() => {
                    expect(mockNavigate).toHaveBeenCalledWith(
                        '/seller-application/new-application-id/personal-profile',
                    );
                });
                expect(mockedAxios.post).toHaveBeenCalledWith(
                    'http://raktim-backend:8080/api/seller-application',
                    {
                        userId,
                    },
                );
            });
        });

        describe('And the user already has an active application', () => {
            const alreadyActive = {
                response: { data: { errorCode: 'APPLICATION_ALREADY_ACTIVE' } },
            };

            test('Then it should fetch the current application and redirect to it', async () => {
                mockedAxios.post.mockRejectedValue(alreadyActive);
                mockedAxios.get.mockResolvedValue({
                    data: { data: mockSellerApplicationData({ id: 'current-application-id' }) },
                });

                const { result } = renderHookWithWrapper(() => useBecomeASeller());

                act(() => {
                    result.current.handleStartOnboarding();
                });

                await waitFor(() => {
                    expect(mockNavigate).toHaveBeenCalledWith(
                        '/seller-application/current-application-id/personal-profile',
                    );
                });
                expect(mockedAxios.get).toHaveBeenCalledWith(
                    'http://raktim-backend:8080/api/seller-application/current',
                );
                expect(mockShowNotification).not.toHaveBeenCalled();
            });

            test.each([
                [
                    'the fetch fails',
                    () => mockedAxios.get.mockRejectedValue(new Error('Not found')),
                ],
                [
                    'the response has no application',
                    () => mockedAxios.get.mockResolvedValue({ data: {} }),
                ],
            ])('Then it should notify and stay when %s', async (_, arrange) => {
                mockedAxios.post.mockRejectedValue(alreadyActive);
                arrange();

                const { result } = renderHookWithWrapper(() => useBecomeASeller());

                act(() => {
                    result.current.handleStartOnboarding();
                });

                await waitFor(() => {
                    expect(mockShowNotification).toHaveBeenCalledWith(
                        'Could not open your seller application. Please try again.',
                        'error',
                    );
                });
                expect(mockNavigate).not.toHaveBeenCalled();
            });
        });

        describe('And there is any other error', () => {
            test.each([
                [
                    'another error code',
                    { response: { data: { errorCode: 'OTHER', message: 'Server says no' } } },
                    'Server says no',
                ],
                [
                    'no response body',
                    { response: {} },
                    'Could not start your seller application. Please try again.',
                ],
                [
                    'no response',
                    new Error('Network Error'),
                    'Could not start your seller application. Please try again.',
                ],
            ])('Then it should notify and stay for %s', async (_, error, message) => {
                mockedAxios.post.mockRejectedValue(error);

                const { result } = renderHookWithWrapper(() => useBecomeASeller());

                act(() => {
                    result.current.handleStartOnboarding();
                });

                await waitFor(() => {
                    expect(mockShowNotification).toHaveBeenCalledWith(message, 'error');
                });
                expect(mockedAxios.get).not.toHaveBeenCalled();
                expect(mockNavigate).not.toHaveBeenCalled();
            });
        });
    });
});
