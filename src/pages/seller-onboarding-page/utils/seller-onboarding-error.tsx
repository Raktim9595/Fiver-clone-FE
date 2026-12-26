import { Alert, Box, Button } from '@mui/material';
import { Link } from 'react-router';
import { PATH } from '../../../utils/routing/paths';

const SellerOnboardingError = () => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, p: 4 }}>
            <Alert severity="error">
                Could not open your seller application. Please try again.
            </Alert>
            <Button component={Link} to={PATH.SELLER_APPLICATION.ROOT} variant="outlined">
                Go back
            </Button>
        </Box>
    );
};

export default SellerOnboardingError;
