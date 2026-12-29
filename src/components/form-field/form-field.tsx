import { Box, Typography } from '@mui/material';
import { type FormFieldProps } from './form-field.types';

const FormField = ({ label, htmlFor, required, hint, counter, children }: FormFieldProps) => {
    return (
        <Box>
            <Typography
                component="label"
                htmlFor={htmlFor}
                variant="body2"
                sx={{ display: 'block', fontWeight: 600, mb: '0.5rem' }}
            >
                {label}
                {required && (
                    <Box component="span" sx={{ color: 'error.main' }}>
                        {' *'}
                    </Box>
                )}
            </Typography>
            {children}
            {(hint || counter) && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: '0.25rem' }}>
                    <Typography variant="caption" color="text.secondary">
                        {hint}
                    </Typography>
                    {counter && (
                        <Typography
                            variant="caption"
                            color={counter.length > counter.max ? 'error' : 'text.secondary'}
                        >
                            {`${counter.length}/${counter.max}`}
                        </Typography>
                    )}
                </Box>
            )}
        </Box>
    );
};

export default FormField;
