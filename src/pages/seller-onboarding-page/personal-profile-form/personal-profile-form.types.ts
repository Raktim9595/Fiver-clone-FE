import { type Control, type FieldErrors, type UseFormHandleSubmit } from 'react-hook-form';
import { type Country, type Language } from '../../../types/info.types';

export type PersonalProfileFormType = {
    displayName: string;
    professionalHeadline: string;
    description: string;
    country: Country | null;
    phoneNumber: string;
    languages: Language[];
};

export const personalProfileFormInitialValues: PersonalProfileFormType = {
    displayName: '',
    professionalHeadline: '',
    description: '',
    country: null,
    phoneNumber: '',
    languages: [],
};

/** Same limits as the backend columns. */
export const PERSONAL_PROFILE_MAX_LENGTH = {
    displayName: 100,
    professionalHeadline: 120,
    description: 600,
};

export const PERSONAL_PROFILE_TIPS = [
    'Write a clear headline',
    'Describe your experience and skills',
];

export type UsePersonalProfileForm = (savedValues?: PersonalProfileFormType) => {
    control: Control<PersonalProfileFormType>;
    errors: FieldErrors<PersonalProfileFormType>;
    handleSubmit: UseFormHandleSubmit<PersonalProfileFormType>;
    onSubmit: (data: PersonalProfileFormType) => void;
    /** What is in the form right now. */
    values: PersonalProfileFormType;
    completionPercentage: number;
};

export type PersonalProfileFormViewProps = ReturnType<UsePersonalProfileForm>;
