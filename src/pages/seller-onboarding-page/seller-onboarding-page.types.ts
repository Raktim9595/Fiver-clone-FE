import { SellerOnBoardingSteps } from '../../types/seller-application.types';

export const SellerOnboardingStepIds = {
    PERSONAL: 'personal',
    PROFESSIONAL: 'professional',
    REVIEW: 'review',
};

export type SellerOnboardingStepId =
    (typeof SellerOnboardingStepIds)[keyof typeof SellerOnboardingStepIds];

export const SELLER_ONBOARDING_STEPS = [
    { id: SellerOnboardingStepIds.PERSONAL, label: 'Personal', content: null },
    { id: SellerOnboardingStepIds.PROFESSIONAL, label: 'Professional', content: null },
    { id: SellerOnboardingStepIds.REVIEW, label: 'Review', content: null },
];

export const STEP_QUERY_PARAM = 'step';

export const STEP_ID_BY_APPLICATION_STEP: Record<SellerOnBoardingSteps, SellerOnboardingStepId> = {
    [SellerOnBoardingSteps.PERSONAL_PROFILE]: SellerOnboardingStepIds.PERSONAL,
    [SellerOnBoardingSteps.PROFESSIONAL_PROFILE]: SellerOnboardingStepIds.PROFESSIONAL,
    [SellerOnBoardingSteps.REVIEW]: SellerOnboardingStepIds.REVIEW,
    [SellerOnBoardingSteps.ONBOARDING_COMPLETE]: SellerOnboardingStepIds.REVIEW,
};

export type UseSellerOnboarding = () => {
    activeStepId: SellerOnboardingStepId;
    handleStepChange: (stepId: SellerOnboardingStepId) => void;
    handleExit: () => void;
};

export type SellerOnboardingPageViewProps = ReturnType<UseSellerOnboarding>;
