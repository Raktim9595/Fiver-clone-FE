import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Stepper from './stepper';
import { type StepConfig } from './stepper.types';

const steps: StepConfig[] = [
    {
        id: 'personal',
        label: 'Personal',
        content: ({ goNext, goToStep }) => (
            <>
                <button onClick={goNext}>Continue</button>
                <button onClick={() => goToStep('review')}>Skip to review</button>
            </>
        ),
    },
    {
        id: 'professional',
        label: 'Professional',
        content: ({ goBack }) => <button onClick={goBack}>Back</button>,
    },
    { id: 'review', label: 'Review', content: <p>Review summary</p> },
];

describe('Stepper, Unit Test', () => {
    test('When a step uses goNext and goBack, Then it should move between steps', () => {
        render(<Stepper steps={steps} />);

        fireEvent.click(screen.getByText('Continue'));
        fireEvent.click(screen.getByText('Back'));

        expect(screen.getByText('Continue')).toBeInTheDocument();
    });

    test('When a step calls goToStep, Then it should show that step', () => {
        render(<Stepper steps={steps} />);

        fireEvent.click(screen.getByText('Skip to review'));

        expect(screen.getByText('Review summary')).toBeInTheDocument();
        expect(screen.queryByText('Continue')).not.toBeInTheDocument();
    });

    test('When initialStepId is passed, Then it should start at that step', () => {
        render(<Stepper steps={steps} initialStepId="professional" />);

        expect(screen.getByText('Back')).toBeInTheDocument();
    });
});
