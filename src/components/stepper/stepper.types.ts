import { type ReactNode } from 'react';

export type UseStepperProps = {
    /** Step ids, in order. */
    stepIds: string[];
    initialStepId?: string;
    /** Set this to control the current step from outside, for example from the url. */
    activeStepId?: string;
    onStepChange?: (stepId: string) => void;
};

export type UseStepper = (props: UseStepperProps) => {
    /** Zero-based position of the current step. */
    activeStep: number;
    activeStepId: string;
    isFirstStep: boolean;
    isLastStep: boolean;
    goNext: () => void;
    goBack: () => void;
    goToStep: (stepId: string) => void;
};

export type StepperControls = ReturnType<UseStepper>;

export type StepConfig = {
    /** Unique within the stepper. */
    id: string;
    label: string;
    /** Pass a function to move between steps from inside it. */
    content: ReactNode | ((controls: StepperControls) => ReactNode);
};

export type StepperProps = {
    steps: StepConfig[];
    /** Only read on first render. */
    initialStepId?: string;
    activeStepId?: UseStepperProps['activeStepId'];
    onStepChange?: UseStepperProps['onStepChange'];
    /** Rendered above the steps, with access to the step controls. */
    header?: (controls: StepperControls) => ReactNode;
    /** Rendered below the step content, with access to the step controls. */
    footer?: (controls: StepperControls) => ReactNode;
};

export type StepperViewProps = {
    steps: Pick<StepConfig, 'id' | 'label'>[];
    activeStep: number;
    /** Content of the current step. */
    children?: ReactNode;
};

export const STEPPER_COLORS = {
    active: '#10B957',
    inactiveBackground: '#EEF0F5',
    inactiveText: '#526075',
    connector: '#C5CBD6',
};
