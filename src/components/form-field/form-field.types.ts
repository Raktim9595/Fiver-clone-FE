import { type ReactNode } from 'react';

export type FormFieldProps = {
    label: string;
    /** Id of the input the label belongs to. */
    htmlFor?: string;
    required?: boolean;
    /** Shown under the input, on the left. */
    hint?: string;
    /** Shows `length/max` under the input, on the right. */
    counter?: { length: number; max: number };
    children: ReactNode;
};
