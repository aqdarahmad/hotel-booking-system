import { FaHome, FaCar, FaPlane, FaMapMarkedAlt } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import { ReactCountryFlag } from 'react-country-flag';
import { useEffect, useState } from "react";
import countriesData from '../../data/countries.json';
import {
    Dialog,
    DialogTitle,
    Grid,
    Button,
    Typography,
    Avatar,
    Box,
    AppBar,
    Toolbar,
    IconButton,
} from '@mui/material';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [countries, setCountries] = useState([]);
    const [selected, setSelected] = useState("PS");

    const navigate = useNavigate();

    useEffect(() => {
        setCountries(countriesData);
    }, []);

    const handleLogin = () => navigate("/login");
    const handleRegister = () => navigate("/signup");
    const handleSelect = (code) => {
        setSelected(code);
        setOpen(false);
    }

    return (
        <>
            {/* Top Navbar */}
            <AppBar position="static" sx={{ backgroundColor: "rgba(33, 45, 208, 1)" }}>
                <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", cursor: "pointer" }} onClick={() => navigate("/")}>
                        Booking.Com
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                        <Button color="inherit" onClick={() => navigate("/listyourproperty")}>List Your Property</Button>
                        <Typography>USD</Typography>
                        <IconButton color="inherit" onClick={() => setOpen(true)}>
                            <ReactCountryFlag countryCode={selected} svg style={{ width: "2em", height: "2em" }} />
                        </IconButton>
                        <IconButton color="inherit" onClick={() => navigate("/contact")}>
                            <HelpCircle size={24} />
                        </IconButton>
                        <Button color="inherit" onClick={handleLogin}>Sign In</Button>
                        <Button variant="contained" color="secondary" onClick={handleRegister}>Register</Button>
                    </Box>
                </Toolbar>
            </AppBar>

           
            <Box sx={{ backgroundColor: "rgba(232, 233, 236, 1)", py: 1 }}>
                <Toolbar sx={{ display: "flex", justifyContent: "center", gap: 4 }}>
                    <Button startIcon={<FaHome />} onClick={() => navigate("/stays")}>Stays</Button>
                    <Button startIcon={<FaCar />} onClick={() => navigate("/carcentral")}>Car Central</Button>
                    <Button startIcon={<FaPlane />} onClick={() => navigate("/airporttaxis")}>Airport Taxis</Button>
                    <Button startIcon={<FaMapMarkedAlt />} onClick={() => navigate("/attractions")}>Attractions</Button>
                </Toolbar>
            </Box>

            
            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="lg">
                <DialogTitle sx={{ fontSize: "1.5rem", fontWeight: "bold", textAlign: "center" }}>
                    Select your Language
                </DialogTitle>
                <Box sx={{ p: 4 }}>
                    <Grid container spacing={3} justifyContent="center">
                        {countries?.map((c) => (
                            <Grid item xs={6} sm={4} md={3} lg={2} key={c.code}>
                                <Button
                                    fullWidth
                                    variant={selected === c.code ? "contained" : "outlined"}
                                    onClick={() => handleSelect(c.code)}
                                    sx={{
                                        flexDirection: "column",
                                        py: 2,
                                        borderRadius: 2,
                                        transition: "all 0.2s",
                                        "&:hover": {
                                            transform: "scale(1.05)",
                                        },
                                    }}
                                >
                                    <Avatar
                                        sx={{
                                            mb: 1,
                                            width: 50,
                                            height: 50,
                                            border: selected === c.code ? "2px solid #e3e7ecff" : "none",
                                        }}
                                    >
                                        <ReactCountryFlag
                                            countryCode={c.code}
                                            svg
                                            style={{ width: "2.5em", height: "2.5em" }}
                                        />
                                    </Avatar>
                                    <Typography sx={{ fontWeight: "bold", textAlign: "center", fontSize: "0.9rem" }}>
                                        {c.name}
                                    </Typography>
                                </Button>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Dialog>
        </>
    );
}
