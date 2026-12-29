import { Language } from '../../types/info.types';
import VirtualizedAutoComplete from '../virtualized-autocomplete/virtualized-autocomplete';
import { LanguageSelectViewProps } from './language-select.types';

export const LanguageSelectView = <Multiple extends boolean = false>({
    multiple,
    isLoading,
    languages,
    error,
    helperText,
    onChange,
    value,
    id,
    label = 'Select Language',
}: LanguageSelectViewProps<Multiple>) => {
    return (
        <VirtualizedAutoComplete<Language, Multiple>
            multiple={multiple}
            options={languages}
            getOptionLabel={(option) => option.language}
            error={error}
            helperText={helperText}
            id={id}
            label={label}
            isLoading={isLoading}
            value={value}
            onChange={onChange}
        />
    );
};
