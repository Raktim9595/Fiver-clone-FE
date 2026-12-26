import { Box, Step, StepConnector, StepLabel, Stepper } from '@mui/material';
import { STEPPER_COLORS, type StepperViewProps } from './stepper.types';

export const StepperView = ({ steps, activeStep, children }: StepperViewProps) => {
    return (
        <Box sx={{ width: '100%' }}>
            <Box sx={{ overflowX: 'auto', py: '0.5rem' }}>
                <Stepper
                    activeStep={activeStep}
                    connector={
                        <StepConnector
                            sx={{
                                '& .MuiStepConnector-line': {
                                    borderTopStyle: 'dashed',
                                    borderTopWidth: '0.125rem',
                                    borderColor: STEPPER_COLORS.connector,
                                },
                            }}
                        />
                    }
                    sx={{
                        maxWidth: `${steps.length * 14}rem`,
                        mx: 'auto',
                    }}
                >
                    {steps.map((step, index) => (
                        <Step
                            key={step.id}
                            aria-current={index === activeStep ? 'step' : undefined}
                        >
                            <StepLabel
                                sx={{
                                    '& .MuiStepIcon-root': {
                                        fontSize: '2.25rem',
                                        color: STEPPER_COLORS.inactiveBackground,
                                    },
                                    '& .MuiStepIcon-text': {
                                        fill: STEPPER_COLORS.inactiveText,
                                        fontWeight: 600,
                                    },
                                    '& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed':
                                        {
                                            color: STEPPER_COLORS.active,
                                        },
                                    '& .Mui-active .MuiStepIcon-text': {
                                        fill: '#FFFFFF',
                                    },
                                    '& .MuiStepLabel-label': {
                                        textTransform: 'capitalize',
                                        whiteSpace: 'nowrap',
                                        borderBottom: '0.125rem solid transparent',
                                        py: '0.25rem',
                                    },
                                    '& .MuiStepLabel-label.Mui-active': {
                                        color: STEPPER_COLORS.active,
                                        borderBottomColor: STEPPER_COLORS.active,
                                    },
                                }}
                            >
                                {step.label}
                            </StepLabel>
                        </Step>
                    ))}
                </Stepper>
            </Box>

            <Box sx={{ mt: '2rem' }}>{children}</Box>
        </Box>
    );
};
