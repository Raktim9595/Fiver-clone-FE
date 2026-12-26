import { StepperView } from './stepper-view';
import { type StepperProps } from './stepper.types';
import { useStepper } from './use-stepper';

const Stepper = ({ steps, initialStepId }: StepperProps) => {
    const controls = useStepper({ stepIds: steps.map((step) => step.id), initialStepId });
    const content = steps[controls.activeStep]?.content;

    return (
        <StepperView steps={steps} activeStep={controls.activeStep}>
            {typeof content === 'function' ? content(controls) : content}
        </StepperView>
    );
};

export default Stepper;
