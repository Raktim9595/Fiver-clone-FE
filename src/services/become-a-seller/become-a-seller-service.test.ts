import { beforeEach, describe, expect, test, vi } from 'vitest';
import { mockedAxios } from '../../utils/test-setups';
import { mockSellerApplicationData } from '../../__mocks__/data/become-a-seller-mock.data';
import {
    getCurrentSellerApplication,
    getSellerApplication,
    startSellerApplication,
} from './become-a-seller.service';
import axios from 'axios';

beforeEach(() => {
    vi.clearAllMocks();
});

describe('Given become a seller services, Unit Test', () => {
    describe('Given method startSellerApplication, When called', () => {
        describe('And the request is a success', () => {
            test('Then it should hit proper end point and return proper data', async () => {
                const data = mockSellerApplicationData();
                const userId = data.user.id;
                mockedAxios.post.mockResolvedValue({
                    data: {
                        data,
                    },
                });

                const res = await startSellerApplication({
                    userId,
                });

                expect(axios.post).toHaveBeenCalledWith(
                    'http://raktim-backend:8080/api/seller-application',
                    {
                        userId,
                    },
                );

                expect(res.data).toStrictEqual(data);
            });
        });
    });

    describe('Given method getCurrentSellerApplication, When called', () => {
        describe('And the request is a success', () => {
            test('Then it should hit proper end point and return proper data', async () => {
                const data = mockSellerApplicationData();
                mockedAxios.get.mockResolvedValue({
                    data: {
                        data,
                    },
                });

                const res = await getCurrentSellerApplication();

                expect(axios.get).toHaveBeenCalledWith(
                    'http://raktim-backend:8080/api/seller-application/current',
                );
                expect(res.data).toStrictEqual(data);
            });
        });

        describe('And the request fails', () => {
            test('Then it should pass the error to the caller', async () => {
                const error = new Error('Not found');
                mockedAxios.get.mockRejectedValue(error);

                await expect(getCurrentSellerApplication()).rejects.toBe(error);
            });
        });
    });

    describe('Given method getSellerApplication, When called', () => {
        test('Then it should fetch the application with that id', async () => {
            const data = mockSellerApplicationData();
            mockedAxios.get.mockResolvedValue({ data: { data } });

            const res = await getSellerApplication(data.id);

            expect(axios.get).toHaveBeenCalledWith(
                `http://raktim-backend:8080/api/seller-application/${data.id}`,
            );
            expect(res.data).toStrictEqual(data);
        });
    });
});
