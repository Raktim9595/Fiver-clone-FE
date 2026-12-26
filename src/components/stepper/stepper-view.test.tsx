import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { StepperView } from './stepper-view';

const steps = [
    { id: 'personal', label: 'Personal' },
    { id: 'professional', label: 'Professional' },
    { id: 'review', label: 'Review' },
];

describe('StepperView, Unit Test', () => {
    test('When rendered, Then it should show every label and the content', () => {
        render(
            <StepperView steps={steps} activeStep={0}>
                <p>Personal form</p>
            </StepperView>,
        );

        steps.forEach(({ label }) => expect(screen.getByText(label)).toBeInTheDocument());
        expect(screen.getByText('Personal form')).toBeInTheDocument();
    });

    test('When a step is active, Then it should be marked as the current step', () => {
        render(<StepperView steps={steps} activeStep={2} />);

        expect(screen.getByText('Review').closest('[aria-current="step"]')).not.toBeNull();
        expect(screen.getByText('Personal').closest('[aria-current="step"]')).toBeNull();
    });
});
