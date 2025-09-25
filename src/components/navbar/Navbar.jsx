import { FaHome, FaCar, FaPlane, FaMapMarkedAlt } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import { ReactCountryFlag } from 'react-country-flag';
import { useEffect, useState } from "react";
import countriesData from '../../data/countries.json';
import currencyData from '../../data/currency.json';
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
    const navigate = useNavigate();

    // States
    const [openCurrency, setOpenCurrency] = useState(false);
    const [openLanguage, setOpenLanguage] = useState(false);

    const [countries, setCountries] = useState([]);
    const [currencies, setCurrencies] = useState([]);

    const [selectedCountry, setSelectedCountry] = useState("PS");
    const [selectedCurrency, setSelectedCurrency] = useState("USD");

    useEffect(() => {
        setCountries(countriesData);
        setCurrencies(currencyData);
    }, []);

    // Handlers
    const handleLogin = () => navigate("/login");
    const handleRegister = () => navigate("/signup");

    const handleSelectCountry = (code) => {
        setSelectedCountry(code);
        setOpenLanguage(false);
    };

    const handleSelectCurrency = (code) => {
        setSelectedCurrency(code);
        setOpenCurrency(false);
    };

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

                        {/* Currency Button */}
                        <Button color="inherit" onClick={() => setOpenCurrency(true)}>
                            {selectedCurrency}
                        </Button>

                        {/* Language Button */}
                        <IconButton color="inherit" onClick={() => setOpenLanguage(true)}>
                            <ReactCountryFlag countryCode={selectedCountry} svg style={{ width: "2em", height: "2em" }} />
                        </IconButton>

                        <IconButton color="inherit" onClick={() => navigate("/contact")}>
                            <HelpCircle size={24} />
                        </IconButton>

                        <Button color="inherit" onClick={handleLogin}>Sign In</Button>
                        <Button variant="contained" color="secondary" onClick={handleRegister}>Register</Button>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Bottom Navbar */}
            <Box sx={{ backgroundColor: "rgba(232, 233, 236, 1)", py: 1 }}>
                <Toolbar sx={{ display: "flex", justifyContent: "center", gap: 4 }}>
                    <Button startIcon={<FaHome />} onClick={() => navigate("/stays")}>Stays</Button>
                    <Button startIcon={<FaCar />} onClick={() => navigate("/carcentral")}>Car Central</Button>
                    <Button startIcon={<FaPlane />} onClick={() => navigate("/airporttaxis")}>Airport Taxis</Button>
                    <Button startIcon={<FaMapMarkedAlt />} onClick={() => navigate("/attractions")}>Attractions</Button>
                </Toolbar>
            </Box>

            {/* Language Dialog */}
            <Dialog open={openLanguage} onClose={() => setOpenLanguage(false)} maxWidth="lg">
                <DialogTitle sx={{ fontSize: "1.5rem", fontWeight: "bold", textAlign: "center" }}>
                    Select your Language
                </DialogTitle>
                <Box sx={{ p: 4 }}>
                    <Grid container spacing={3} justifyContent="center">
                        {countries?.map((c) => (
                            <Grid item xs={6} sm={4} md={3} lg={2} key={c.code}>
                                <Button
                                    fullWidth
                                    variant={selectedCountry === c.code ? "contained" : "outlined"}
                                    onClick={() => handleSelectCountry(c.code)}
                                    sx={{
                                        flexDirection: "column",
                                        py: 2,
                                        borderRadius: 2,
                                        transition: "all 0.2s",
                                        "&:hover": { transform: "scale(1.05)" }
                                    }}
                                >
                                    <Avatar
                                        sx={{
                                            mb: 1,
                                            width: 50,
                                            height: 50,
                                            border: selectedCountry === c.code ? "2px solid #e3e7ecff" : "none",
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

            {/* Currency Dialog */}
            <Dialog open={openCurrency} onClose={() => setOpenCurrency(false)} maxWidth="sm">
                <DialogTitle sx={{ fontWeight: "bold", textAlign: "center" }}>Select your Currency</DialogTitle>
                <Box sx={{ p: 3 }}>
                    <Grid container spacing={2}>
                        {currencies?.map((c) => (
                            <Grid item xs={6} sm={4} md={3} key={c.code}>
                                <Button
                                    fullWidth
                                    variant={selectedCurrency === c.code ? "contained" : "outlined"}
                                    onClick={() => handleSelectCurrency(c.code)}
                                    sx={{ flexDirection: "column", py: 2 }}
                                >
                                    <Typography sx={{ fontWeight: "bold" }}>{c.code}</Typography>
                                    <Typography variant="caption">{c.name}</Typography>
                                </Button>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Dialog>
        </>
    );
}
