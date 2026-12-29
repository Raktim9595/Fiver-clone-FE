import { AutocompleteProps } from '@mui/material';
import { Country } from '../../types/info.types';

export type UseCountriesSelect = () => {
    countries: Country[];
    isLoading: boolean;
};

export type CountriesSelectProps = Pick<
    AutocompleteProps<Country, false, false, false>,
    'onChange' | 'value'
> & {
    error?: boolean;
    helperText?: string;
    id?: string;
    /** Pass an empty string when the label is rendered outside the field. */
    label?: string;
};

export type CountriesSelectViewProps = ReturnType<UseCountriesSelect> & CountriesSelectProps;
