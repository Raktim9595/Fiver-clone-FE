import { useNavigate, useSearchParams } from 'react-router';
import { PATH } from '../../utils/routing/paths';
import { STEP_QUERY_PARAM, type UseSellerOnboarding } from './seller-onboarding-page.types';

export const useSellerOnboarding: UseSellerOnboarding = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const handleStepChange = (stepId: string) => {
        setSearchParams({ [STEP_QUERY_PARAM]: stepId });
    };

    const handleExit = () => {
        void navigate(PATH.SELLER_APPLICATION.ROOT);
    };

    return {
        activeStepId: searchParams.get(STEP_QUERY_PARAM) ?? '',
        handleStepChange,
        handleExit,
    };
};
