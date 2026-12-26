import { StepperView } from './stepper-view';
import { type StepperProps } from './stepper.types';
import { useStepper } from './use-stepper';

const Stepper = ({ steps, header, footer, ...stepperProps }: StepperProps) => {
    const controls = useStepper({ stepIds: steps.map((step) => step.id), ...stepperProps });
    const content = steps[controls.activeStep]?.content;

    return (
        <>
            {header?.(controls)}
            <StepperView steps={steps} activeStep={controls.activeStep}>
                {typeof content === 'function' ? content(controls) : content}
            </StepperView>
            {footer?.(controls)}
        </>
    );
};

export default Stepper;
