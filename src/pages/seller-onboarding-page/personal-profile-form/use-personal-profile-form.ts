import { zodResolver } from '@hookform/resolvers/zod';
import { type Resolver, useForm, useWatch } from 'react-hook-form';
import {
    personalProfileFormInitialValues,
    type PersonalProfileFormType,
    type UsePersonalProfileForm,
} from './personal-profile-form.types';
import { personalProfileValidationSchema } from './validation-schema';

export const usePersonalProfileForm: UsePersonalProfileForm = (savedValues) => {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<PersonalProfileFormType>({
        mode: 'onTouched',
        defaultValues: savedValues ?? personalProfileFormInitialValues,
        // Fills the form when saved data arrives later, without losing what was typed.
        values: savedValues,
        resetOptions: { keepDirtyValues: true },
        resolver: zodResolver(personalProfileValidationSchema) as Resolver<PersonalProfileFormType>,
    });

    const values: PersonalProfileFormType = useWatch({ control }) as PersonalProfileFormType;

    // Saving comes with the backend integration.
    const onSubmit = () => {};

    return {
        control,
        errors,
        handleSubmit,
        onSubmit,
        values,
        // The application's completion comes from the backend, which is not read yet.
        completionPercentage: 0,
    };
};
