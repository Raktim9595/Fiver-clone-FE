import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import SellerPersonalInfoPanel from './seller-personal-info-panel';

describe('SellerPersonalInfoPanel, Unit Test', () => {
    test('When there are no tips, Then it should not show the tips heading', () => {
        render(
            <SellerPersonalInfoPanel
                title="Title"
                description="Description"
                tips={[]}
                progress={{ label: 'Progress', value: 0 }}
            />,
        );

        expect(screen.queryByText('Tips')).not.toBeInTheDocument();
    });
});
