import { PersonalProfileFormView } from './personal-profile-form-view';
import { usePersonalProfileForm } from './use-personal-profile-form';

const PersonalProfileForm = () => {
    const props = usePersonalProfileForm();
    return <PersonalProfileFormView {...props} />;
};

export default PersonalProfileForm;
