import { AutocompleteProps } from '@mui/material';
import { Language } from '../../types/info.types';

export type UseLangugageSelect = () => {
    languages: Language[];
    isLoading: boolean;
};

export type LanguageSelectProps<Multiple extends boolean = false> = Pick<
    AutocompleteProps<Language, Multiple, false, false>,
    'onChange' | 'value'
> & {
    multiple?: Multiple;
    error?: boolean;
    helperText?: string;
    id?: string;
    /** Pass an empty string when the label is rendered outside the field. */
    label?: string;
};

export type LanguageSelectViewProps<Multiple extends boolean = false> =
    ReturnType<UseLangugageSelect> & LanguageSelectProps<Multiple>;
