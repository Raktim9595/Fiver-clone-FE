export type SellerPersonalInfoPanelProps = {
    title: string;
    description: string;
    tips: string[];
    progress: {
        label: string;
        /** 0 to 100. */
        value: number;
    };
};
