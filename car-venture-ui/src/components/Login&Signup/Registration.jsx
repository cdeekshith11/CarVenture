import {
    Box, Button, TextField, InputAdornment, IconButton, Snackbar, Typography
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../../appstate/appthunk/authThunk";

const Registration = () => {
    const dispatch = useDispatch();
    const { isAuthenticated, role, error } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [snackOpen, setSnackOpen] = useState(false);
    const [snackMsg, setSnackMsg] = useState("");

    const validationSchema = Yup.object({
        name: Yup.string().min(2, "Too Short!").required("Required"),
        phone: Yup.string().matches(/^\d{10}$/, "Must be exactly 10 digits").required("Required"),
        email: Yup.string().email("Invalid email").required("Required"),
        password: Yup.string().min(6, "Min 6 characters").required("Required"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Required"),
    });

    const handleFormSubmit = async (values) => {
        try {
            const resultAction = await dispatch(
                signupUser({
                    name: values.name,
                    email: values.email,
                    password: values.confirmPassword,
                    phone: values.phone,
                })
            );
    
            if (signupUser.fulfilled.match(resultAction)) {
                setSnackMsg("Signup successful! Redirecting to login...");
                setSnackOpen(true);
    
                
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
            } else {
                setSnackMsg(resultAction.payload || "Signup failed");
                setSnackOpen(true);
            }
        } catch (error) {
            setSnackMsg("Unexpected error during signup");
            setSnackOpen(true);
        }
    };
    

    useEffect(() => {
        if (isAuthenticated && role) {
            navigate(role === "Admin" ? "/admindashboard" : "/dashboard");
        }
        if (error) {
            setSnackMsg(typeof error === "string" ? error : "Signup failed");
            setSnackOpen(true);
        }
    }, [isAuthenticated, role, error]);

    return (

        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            sx={{
                backgroundColor: "#dddddd",
                paddingTop: 8,
                paddingBottom: 8,
                minHeight: "calc(100vh - 120px)",
            }}
        >
            <Box
                width={400}
                p={4}
                bgcolor="white"
                borderRadius={5}
                sx={{
                    boxShadow: "0px 10px 10px rgba(0,0,0,0.4)",
                    border: "1px solid black",
                }}
            >
                <Typography variant="h2" textAlign={"center"} fontWeight={600}>SignUp</Typography>
                <Formik
                    initialValues={{
                        name: "",
                        phone: "",
                        email: "",
                        password: "",
                        confirmPassword: "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleFormSubmit}
                >
                    {({ errors, touched }) => (
                        <Form>
                            <Field
                                name="name"
                                as={TextField}
                                fullWidth
                                margin="normal"
                                placeholder="Full Name"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                error={touched.name && Boolean(errors.name)}
                                helperText={touched.name && errors.name}
                            />
                            <Field
                                name="phone"
                                as={TextField}
                                fullWidth
                                margin="normal"
                                placeholder="Phone Number"
                                type="tel"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PhoneIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                error={touched.phone && Boolean(errors.phone)}
                                helperText={touched.phone && errors.phone}
                            />
                            <Field
                                name="email"
                                as={TextField}
                                fullWidth
                                margin="normal"
                                placeholder="Email"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                error={touched.email && Boolean(errors.email)}
                                helperText={touched.email && errors.email}
                            />
                            <Field
                                name="password"
                                as={TextField}
                                fullWidth
                                margin="normal"
                                placeholder="Password"
                                type={showPassword ? "text" : "password"}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockIcon />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => setShowPassword(!showPassword)}>
                                                {showPassword ? <Visibility /> : <VisibilityOff />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                error={touched.password && Boolean(errors.password)}
                                helperText={touched.password && errors.password}
                            />
                            <Field
                                name="confirmPassword"
                                as={TextField}
                                fullWidth
                                margin="normal"
                                placeholder="Confirm Password"
                                type={showConfirmPassword ? "text" : "password"}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockIcon />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            >
                                                {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                                helperText={touched.confirmPassword && errors.confirmPassword}
                            />
                            <Button fullWidth type="submit" variant="contained"
                                sx={{
                                    mt: 3, color: "white", backgroundColor: "black",
                                    transition: 'all 0.3s ease-in-out',
                                    '&:hover': {
                                        backgroundColor: 'white',
                                        color: 'black',
                                        borderColor: 'black',
                                        border : '2px solid black'
                                    },
                                }}>
                                Signup
                            </Button>
                        </Form>
                    )}
                </Formik>

                <Snackbar
                    open={snackOpen}
                    autoHideDuration={3000}
                    onClose={() => setSnackOpen(false)}
                    message={snackMsg}
                  //  ContentProps={{ role: 'alert' }} // ✅ Add this!
                />
            </Box>
        </Box>
    );
};

export default Registration;
