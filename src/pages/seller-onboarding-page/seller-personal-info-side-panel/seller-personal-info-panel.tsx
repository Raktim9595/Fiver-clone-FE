import { Box, Card, CardContent, Divider, LinearProgress, Typography } from '@mui/material';
import { type SellerPersonalInfoPanelProps } from './seller-personal-info-panel.types';

const SellerPersonalInfoPanel = ({
    title,
    description,
    tips,
    progress,
}: SellerPersonalInfoPanelProps) => {
    return (
        <Card component="aside" variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: '1.5rem' }}>
                <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 700 }}>
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: '1rem' }}>
                    {description}
                </Typography>
                {tips.length > 0 && (
                    <>
                        <Divider sx={{ my: '1.5rem' }} />
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            Tips
                        </Typography>
                        <Box component="ul" sx={{ pl: '1.25rem', color: 'text.secondary' }}>
                            {tips.map((tip) => (
                                <Typography
                                    key={tip}
                                    component="li"
                                    variant="body2"
                                    sx={{ mt: '0.5rem' }}
                                >
                                    {tip}
                                </Typography>
                            ))}
                        </Box>
                    </>
                )}
                <Divider sx={{ my: '1.5rem' }} />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {progress.label}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem', mt: '0.75rem' }}>
                    <LinearProgress
                        variant="determinate"
                        color="success"
                        value={progress.value}
                        aria-label={progress.label}
                        sx={{
                            flex: 1,
                            height: '0.625rem',
                            borderRadius: '1rem',
                            bgcolor: 'grey.200',
                        }}
                    />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {`${progress.value}%`}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default SellerPersonalInfoPanel;
