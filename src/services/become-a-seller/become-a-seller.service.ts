import { END_POINTS } from '../../api';
import { privateRequest } from '../../api/axios';
import {
    CurrentSellerApplicationApiResponse,
    StartSellerApplicationApiResponse,
    StartSellerApplicationRequestBody,
} from '../../types/seller-application.types';

export const startSellerApplication = async (data: StartSellerApplicationRequestBody) => {
    const res = await privateRequest.post<StartSellerApplicationApiResponse>(
        END_POINTS.SELLER_APPLICATION.START,
        data,
    );

    return res.data;
};

export const getCurrentSellerApplication = async () => {
    const res = await privateRequest.get<CurrentSellerApplicationApiResponse>(
        END_POINTS.SELLER_APPLICATION.CURRENT,
    );

    return res.data;
};
