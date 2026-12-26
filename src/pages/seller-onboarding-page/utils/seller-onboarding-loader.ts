import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getSellerApplication } from '../../../services/become-a-seller/become-a-seller.service';
import { queryClient } from '../../../utils/query-client';
import { QUERY_CONSTANT } from '../../../utils/query-constants';
import {
    SellerOnboardingStepIds,
    STEP_ID_BY_APPLICATION_STEP,
    STEP_QUERY_PARAM,
} from '../seller-onboarding-page.types';

const sellerOnboardingLoader = async ({ params, request }: LoaderFunctionArgs) => {
    const id = params.id ?? '';
    const response = await queryClient.fetchQuery({
        queryKey: [QUERY_CONSTANT.GET_SELLER_APPLICATION, id],
        queryFn: () => getSellerApplication(id),
        // the redirect below runs this loader again, which should reuse the response just fetched
        staleTime: 5000,
        retry: false,
    });

    const stepId =
        STEP_ID_BY_APPLICATION_STEP[response.data.currentStep] ?? SellerOnboardingStepIds.PERSONAL;
    const url = new URL(request.url);

    if (url.searchParams.get(STEP_QUERY_PARAM) !== stepId) {
        url.searchParams.set(STEP_QUERY_PARAM, stepId);
        return redirect(url.pathname + url.search);
    }

    return response.data;
};

export default sellerOnboardingLoader;
