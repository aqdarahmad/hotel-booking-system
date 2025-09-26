import { Box, TextField, Button, Typography, Divider, Grid, Paper } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import AppleIcon from '@mui/icons-material/Apple';

export default function Register() {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#fafafa' }}>
            <Paper elevation={3} sx={{ p: 4, width: 400 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                     create an account
                </Typography>
                <Typography gutterBottom>
                    You can sign in using your Booking.com account to access our services.
                </Typography>
                <TextField
                    label="Email address"
                    placeholder="Enter your email address"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    
                />
                 <TextField
                    label="Password"
                    placeholder="Enter your Password"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    
                />
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ py: 1.5, mt: 1 }}
                >
                    Continue with email
                </Button>
                <Divider sx={{ my: 3 }}>or use one of these options</Divider>
                <Grid container spacing={2} justifyContent="center">
                    <Grid item>
                        <Button variant="outlined" color="blue" sx={{ minWidth: 60, minHeight: 60 }}>
                            <GoogleIcon fontSize="large" />
                        </Button>
                    </Grid>
                    <Grid item>
                        <Button variant="outlined" color="blue" sx={{ minWidth: 60, minHeight: 60 }}>
                            <AppleIcon fontSize="large" />
                        </Button>
                    </Grid>
                    <Grid item>
                        <Button variant="outlined" color="blue" sx={{ minWidth: 60, minHeight: 60 }}>
                            <FacebookIcon fontSize="large" />
                        </Button>
                    </Grid>
                </Grid>
                <Typography variant="caption" display="block" sx={{ mt: 3 }}>
                    By signing in or creating an account, you agree with our&nbsp;
                    <a href="#">Terms & Conditions</a>
                    &nbsp;and&nbsp;
                    <a href="#">Privacy Statement</a>
                </Typography>
                <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    All rights reserved.<br />
                    Copyright (2006–2025) – Booking.com™
                </Typography>
            </Paper>
        </Box>
    );
}
//
