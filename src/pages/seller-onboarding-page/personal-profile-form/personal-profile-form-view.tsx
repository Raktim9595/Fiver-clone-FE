import CheckIcon from '@mui/icons-material/Check';
import { Grid, Typography } from '@mui/material';
import { Controller } from 'react-hook-form';
import { CountriesSelect } from '../../../components/countries-select';
import { FormField } from '../../../components/form-field';
import { FormInput } from '../../../components/form-input';
import { LanguageSelect } from '../../../components/language-select';
import {
    PERSONAL_PROFILE_MAX_LENGTH,
    PERSONAL_PROFILE_TIPS,
    type PersonalProfileFormViewProps,
} from './personal-profile-form.types';
import { SellerPersonalInfoPanel } from '../seller-personal-info-side-panel';

export const PersonalProfileFormView = ({
    control,
    errors,
    handleSubmit,
    onSubmit,
    values,
    completionPercentage,
}: PersonalProfileFormViewProps) => {
    const showDisplayNameTick = !!values.displayName.trim() && !errors.displayName;

    return (
        <Grid container spacing={{ xs: 3, lg: 8 }}>
            <Grid size={{ xs: 12, lg: 8 }}>
                <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
                    Personal Profile
                </Typography>
                <Typography color="text.secondary" sx={{ mt: '0.25rem', mb: '1.5rem' }}>
                    Help buyers get to know you.
                </Typography>

                <Grid
                    container
                    spacing={2.5}
                    component="form"
                    id="personal-profile-form"
                    noValidate
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <Grid size={12}>
                        <FormField
                            label="Display Name"
                            htmlFor="displayName"
                            required
                            counter={{
                                length: values.displayName.length,
                                max: PERSONAL_PROFILE_MAX_LENGTH.displayName,
                            }}
                        >
                            <FormInput
                                control={control}
                                name="displayName"
                                id="displayName"
                                error={errors.displayName}
                                iconposition="end"
                                icon={showDisplayNameTick && <CheckIcon color="success" />}
                            />
                        </FormField>
                    </Grid>
                    <Grid size={12}>
                        <FormField
                            label="Professional Headline"
                            htmlFor="professionalHeadline"
                            required
                            counter={{
                                length: values.professionalHeadline.length,
                                max: PERSONAL_PROFILE_MAX_LENGTH.professionalHeadline,
                            }}
                        >
                            <FormInput
                                control={control}
                                name="professionalHeadline"
                                id="professionalHeadline"
                                error={errors.professionalHeadline}
                            />
                        </FormField>
                    </Grid>
                    <Grid size={12}>
                        <FormField
                            label="Description"
                            htmlFor="description"
                            required
                            counter={{
                                length: values.description.length,
                                max: PERSONAL_PROFILE_MAX_LENGTH.description,
                            }}
                        >
                            <FormInput
                                control={control}
                                name="description"
                                id="description"
                                error={errors.description}
                                multiline
                                minRows={3}
                            />
                        </FormField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <FormField label="Country" htmlFor="country" required>
                            <Controller
                                control={control}
                                name="country"
                                render={({ field }) => (
                                    <CountriesSelect
                                        id="country"
                                        label=""
                                        error={!!errors.country}
                                        helperText={errors.country?.message}
                                        onChange={(_, country) => field.onChange(country)}
                                        value={field.value}
                                    />
                                )}
                            />
                        </FormField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <FormField
                            label="Phone Number"
                            htmlFor="phoneNumber"
                            required
                            hint={errors.phoneNumber ? undefined : '10 digits, starting with 0'}
                        >
                            <FormInput
                                control={control}
                                name="phoneNumber"
                                id="phoneNumber"
                                type="tel"
                                error={errors.phoneNumber}
                            />
                        </FormField>
                    </Grid>
                    <Grid size={12}>
                        <FormField label="Languages" htmlFor="languages" required>
                            <Controller
                                control={control}
                                name="languages"
                                render={({ field }) => (
                                    <LanguageSelect
                                        multiple
                                        id="languages"
                                        label=""
                                        error={!!errors.languages}
                                        helperText={errors.languages?.message}
                                        onChange={(_, languages) => field.onChange(languages)}
                                        value={field.value}
                                    />
                                )}
                            />
                        </FormField>
                    </Grid>
                </Grid>
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
                <SellerPersonalInfoPanel
                    title="Why do we need this?"
                    description="This information will appear on your public seller profile and help buyers know more about you."
                    tips={PERSONAL_PROFILE_TIPS}
                    progress={{ label: 'Profile completion', value: completionPercentage }}
                />
            </Grid>
        </Grid>
    );
};
