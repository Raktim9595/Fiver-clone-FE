import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Chip, TextField } from '@mui/material';
import FormField from './form-field';

const meta = {
    title: 'Components/FormField',
    component: FormField,
    tags: ['autodocs'],
    args: {
        label: 'Display Name',
        htmlFor: 'display-name',
        children: <TextField id="display-name" size="small" fullWidth />,
    },
    decorators: [
        (Story) => (
            <Box sx={{ maxWidth: '30rem', p: '1rem' }}>
                <Story />
            </Box>
        ),
    ],
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Required: Story = {
    args: { required: true },
};

export const WithHint: Story = {
    args: { hint: '10 digits, starting with 0' },
};

export const WithCounter: Story = {
    args: { counter: { length: 11, max: 100 } },
};

export const WithHintAndCounter: Story = {
    args: { hint: 'Shown on your public profile', counter: { length: 11, max: 100 } },
};

export const CounterOverLimit: Story = {
    args: { counter: { length: 101, max: 100 } },
};

/** For a group of controls, where the label belongs to no single input. */
export const WithoutHtmlFor: Story = {
    args: {
        label: 'Languages',
        htmlFor: undefined,
        required: true,
        children: (
            <Box sx={{ display: 'flex', gap: '0.75rem' }}>
                <Chip label="English" />
                <Chip label="Nepali" />
            </Box>
        ),
    },
};
