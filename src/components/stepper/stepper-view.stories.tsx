import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Button, Typography } from '@mui/material';

import Stepper from './stepper';
import { StepperView } from './stepper-view';
import { type StepConfig } from './stepper.types';

const meta = {
    title: 'Components/Stepper',
    component: StepperView,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
} satisfies Meta<typeof StepperView>;

export default meta;

type Story = StoryObj<typeof meta>;

const steps = [
    { id: 'personal', label: 'Personal' },
    { id: 'professional', label: 'Professional' },
    { id: 'review', label: 'Review' },
];

export const FirstStep: Story = {
    args: {
        steps,
        activeStep: 0,
        children: <Typography>Personal step content</Typography>,
    },
};

export const MiddleStep: Story = {
    args: {
        steps,
        activeStep: 1,
        children: <Typography>Professional step content</Typography>,
    },
};

export const LastStep: Story = {
    args: {
        steps,
        activeStep: 2,
        children: <Typography>Review step content</Typography>,
    },
};

export const FiveSteps: Story = {
    args: {
        steps: [
            { id: 'personal', label: 'Personal' },
            { id: 'professional', label: 'Professional' },
            { id: 'identity', label: 'Identity' },
            { id: 'payment', label: 'Payment' },
            { id: 'review', label: 'Review' },
        ],
        activeStep: 2,
        children: <Typography>Identity step content</Typography>,
    },
};

const interactiveSteps: StepConfig[] = steps.map(({ id, label }) => ({
    id,
    label,
    content: ({ goNext, goBack, isFirstStep, isLastStep }) => (
        <Box>
            <Typography>{label} step content</Typography>
            <Box sx={{ display: 'flex', gap: '1rem', mt: '1.5rem' }}>
                <Button variant="outlined" onClick={goBack} disabled={isFirstStep}>
                    Back
                </Button>
                <Button variant="contained" onClick={goNext} disabled={isLastStep}>
                    Continue
                </Button>
            </Box>
        </Box>
    ),
}));

export const Interactive: Story = {
    args: FirstStep.args,
    render: () => <Stepper steps={interactiveSteps} />,
};
