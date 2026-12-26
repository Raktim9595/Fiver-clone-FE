import { BASE_URL } from './axios';

const END_POINTS = {
    SIGN_UP: `${BASE_URL}/auth/signup`,
    SIGN_IN: `${BASE_URL}/auth/signin`,
    CURRENT_USER: `${BASE_URL}/user/me`,
    USERS: (id: string) => `${BASE_URL}/user/${id}`,
    UPLOAD_URL: `${BASE_URL}/files/upload-url`,
    FILE_UPLOAD_COMPLETE: (fileId: string) => `${BASE_URL}/files/${fileId}/complete`,
    FILE_UPLOAD_FAILED: (fileId: string) => `${BASE_URL}/files/${fileId}/failed`,
    FILE_SEARCH: `${BASE_URL}/files/search`,
    DELETE_FILE: (fileId: string) => `${BASE_URL}/files/${fileId}`,
    UPDATE_USER: (id: string) => `${BASE_URL}/user/${id}`,
    INFO: {
        GET_ROLES: `${BASE_URL}/roles`,
        GET_COUNTRIES: `${BASE_URL}/info/country`,
        GET_TIMEZONES: `${BASE_URL}/info/timezone`,
        GET_LANGUAGES: `${BASE_URL}/info/language`,
    },
    SELLER_APPLICATION: {
        START: `${BASE_URL}/seller-application`,
        CURRENT: `${BASE_URL}/seller-application/current`,
        BY_ID: (id: string) => `${BASE_URL}/seller-application/${id}`,
    },
};

export default END_POINTS;
