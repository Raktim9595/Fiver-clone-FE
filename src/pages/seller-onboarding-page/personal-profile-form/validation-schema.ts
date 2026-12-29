import z from 'zod';
import { countrySchema, languageSchema } from '../../../types/info.types';
import { PERSONAL_PROFILE_MAX_LENGTH } from './personal-profile-form.types';

const requiredText = (label: string, max: number) =>
    z
        .string()
        .trim()
        .nonempty(`${label} is required`)
        .max(max, `${label} must be at most ${max} characters`);

export const personalProfileValidationSchema = z.object({
    displayName: requiredText('Display name', PERSONAL_PROFILE_MAX_LENGTH.displayName),
    professionalHeadline: requiredText(
        'Professional headline',
        PERSONAL_PROFILE_MAX_LENGTH.professionalHeadline,
    ),
    description: requiredText('Description', PERSONAL_PROFILE_MAX_LENGTH.description),
    country: countrySchema.nullable().refine((value) => value !== null, {
        message: 'Country is required',
    }),
    phoneNumber: z.string().regex(/^0[0-9]{9}$/, 'Enter 10 digits, starting with 0'),
    languages: z.array(languageSchema).min(1, 'Add at least one language'),
});
