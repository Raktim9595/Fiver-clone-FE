import { END_POINTS } from '../../api';
import { privateRequest } from '../../api/axios';
import {
    CurrentSellerApplicationApiResponse,
    GetSellerApplicationApiResponse,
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

export const getSellerApplication = async (id: string) => {
    const res = await privateRequest.get<GetSellerApplicationApiResponse>(
        END_POINTS.SELLER_APPLICATION.BY_ID(id),
    );

    return res.data;
};
