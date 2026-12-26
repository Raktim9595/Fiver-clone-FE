import { useState } from 'react';
import { type UseStepper } from './stepper.types';

export const useStepper: UseStepper = ({
    stepIds,
    initialStepId = '',
    activeStepId,
    onStepChange,
}) => {
    const [internalId, setInternalId] = useState(initialStepId);
    const selectedId = activeStepId ?? internalId;

    const select = (stepId: string) => {
        setInternalId(stepId);
        onStepChange?.(stepId);
    };

    // an unknown or missing id falls back to the first step
    const activeStep = Math.max(stepIds.indexOf(selectedId), 0);

    const goToIndex = (index: number) => {
        select(stepIds[Math.max(0, Math.min(index, stepIds.length - 1))]);
    };

    return {
        activeStep,
        activeStepId: stepIds[activeStep] ?? '',
        isFirstStep: activeStep === 0,
        isLastStep: activeStep === stepIds.length - 1,
        goNext: () => goToIndex(activeStep + 1),
        goBack: () => goToIndex(activeStep - 1),
        goToStep: (stepId) => {
            if (stepIds.includes(stepId)) select(stepId);
        },
    };
};
