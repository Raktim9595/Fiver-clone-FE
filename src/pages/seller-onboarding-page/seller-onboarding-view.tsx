import { Box, Button } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { CustomStepper } from '../../components/stepper';
import { SELLER_COLORS } from '../become-a-seller-page/become-a-seller-page.types';
import {
    SellerOnboardingStepIds,
    type SellerOnboardingPageViewProps,
} from './seller-onboarding-page.types';
import { PersonalProfileForm } from './personal-profile-form';

export const SellerOnboardingPageView = ({
    activeStepId,
    handleStepChange,
    handleExit,
}: SellerOnboardingPageViewProps) => {
    const SELLER_ONBOARDING_STEPS = [
        {
            id: SellerOnboardingStepIds.PERSONAL,
            label: 'Personal',
            content: <PersonalProfileForm />,
        },
        { id: SellerOnboardingStepIds.PROFESSIONAL, label: 'Professional', content: null },
        { id: SellerOnboardingStepIds.REVIEW, label: 'Review', content: null },
    ];
    return (
        <Box
            component="main"
            sx={{
                width: '100%',
                minWidth: 0,
                boxSizing: 'border-box',
                px: { xs: '1rem', md: '5rem' },
                py: '1.5rem',
            }}
        >
            <CustomStepper
                steps={SELLER_ONBOARDING_STEPS}
                activeStepId={activeStepId}
                onStepChange={handleStepChange}
                header={({ isFirstStep, goBack }) => (
                    <Button
                        type="button"
                        variant="text"
                        startIcon={<ChevronLeftIcon />}
                        onClick={isFirstStep ? handleExit : goBack}
                        sx={{ color: SELLER_COLORS.textPrimary, textTransform: 'none' }}
                    >
                        Back
                    </Button>
                )}
                footer={({ goNext }) => (
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '1.25rem',
                            mt: '2rem',
                        }}
                    >
                        <Button
                            type="button"
                            variant="outlined"
                            onClick={handleExit}
                            sx={{
                                minWidth: '7rem',
                                color: SELLER_COLORS.textPrimary,
                                borderColor: SELLER_COLORS.border,
                                textTransform: 'none',
                            }}
                        >
                            Exit
                        </Button>
                        <Button
                            type="button"
                            variant="contained"
                            onClick={goNext}
                            sx={{
                                minWidth: '10rem',
                                bgcolor: SELLER_COLORS.primary,
                                textTransform: 'none',
                                '&:hover': { bgcolor: SELLER_COLORS.primaryHover },
                            }}
                        >
                            Continue
                        </Button>
                    </Box>
                )}
            />
        </Box>
    );
};
