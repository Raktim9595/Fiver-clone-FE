import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@mui/material';
import SellerPersonalInfoPanel from './seller-personal-info-panel';

const meta = {
    title: 'Pages/SellerOnboardingPage/PersonalProfileForm/InfoPanel',
    component: SellerPersonalInfoPanel,
    tags: ['autodocs'],
    args: {
        title: 'Why do we need this?',
        description:
            'This information will appear on your public seller profile and help buyers know more about you.',
        tips: ['Write a clear headline', 'Describe your experience and skills'],
        progress: { label: 'Profile completion', value: 0 },
    },
    decorators: [
        (Story) => (
            <Box sx={{ maxWidth: '22rem', p: '1rem' }}>
                <Story />
            </Box>
        ),
    ],
} satisfies Meta<typeof SellerPersonalInfoPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NotStarted: Story = {};

export const HalfComplete: Story = {
    args: { progress: { label: 'Profile completion', value: 50 } },
};

export const Complete: Story = {
    args: { progress: { label: 'Profile completion', value: 100 } },
};

export const WithoutTips: Story = {
    args: { tips: [] },
};
