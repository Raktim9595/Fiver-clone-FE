import { SellerOnboardingPageView } from './seller-onboarding-view';
import { useSellerOnboarding } from './use-seller-onboarding';

const SellerOnboardingPage = () => {
    const props = useSellerOnboarding();
    return <SellerOnboardingPageView {...props} />;
};

export default SellerOnboardingPage;
