import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UseBecomeASeller } from './become-a-seller-page.types';
import {
    StartSellerApplicationApiResponse,
    StartSellerApplicationRequestBody,
} from '../../types/seller-application.types';
import { ApiErrorResponse } from '../../types/response.types';
import {
    getCurrentSellerApplication,
    startSellerApplication,
} from '../../services/become-a-seller/become-a-seller.service';
import { useCurrentUser } from '../../utils/hooks';
import { generatePath, useNavigate } from 'react-router';
import { PATH } from '../../utils/routing/paths';
import { QUERY_CONSTANT } from '../../utils/query-constants';
import { useNotification } from '../../providers/notification-provider';

export const useBecomeASeller: UseBecomeASeller = () => {
    const { user } = useCurrentUser();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { showNotification } = useNotification();

    const { mutate } = useMutation<
        StartSellerApplicationApiResponse,
        ApiErrorResponse,
        StartSellerApplicationRequestBody
    >({
        mutationFn: startSellerApplication,
    });

    const goToOnboarding = (applicationId: string) => {
        void navigate(generatePath(PATH.SELLER_APPLICATION.ONBOARDING, { id: applicationId }));
    };

    const resumeApplication = async () => {
        try {
            const response = await queryClient.fetchQuery({
                queryKey: [QUERY_CONSTANT.GET_CURRENT_SELLER_APPLICATION, user.id],
                queryFn: getCurrentSellerApplication,
                staleTime: 0,
                retry: false,
            });
            const applicationId = response?.data?.id;

            if (!applicationId) {
                throw new Error('No current seller application in the response');
            }

            goToOnboarding(applicationId);
        } catch {
            showNotification('Could not open your seller application. Please try again.', 'error');
        }
    };

    const handleStartOnboarding = () => {
        mutate(
            {
                userId: user.id,
            },
            {
                onSuccess: (response) => {
                    goToOnboarding(response.data.id);
                },
                onError: (err) => {
                    const error = err.response?.data;

                    if (error?.errorCode === 'APPLICATION_ALREADY_ACTIVE') {
                        void resumeApplication();
                        return;
                    }

                    showNotification(
                        error?.message ||
                            'Could not start your seller application. Please try again.',
                        'error',
                    );
                },
            },
        );
    };

    return {
        handleStartOnboarding,
        handleSaveForLater: () => {},
    };
};
