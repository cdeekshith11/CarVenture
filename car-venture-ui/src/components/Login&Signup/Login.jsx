import {
    Box, Button, TextField, InputAdornment, IconButton, Snackbar, Dialog,
    DialogTitle, DialogContent, DialogActions, Link, Typography
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../appstate/appthunk/authThunk";

const Login = () => {
    const dispatch = useDispatch();
    const { isAuthenticated, role, error } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [forgotDialogOpen, setForgotDialogOpen] = useState(false);
    const [forgotEmail, setForgotEmail] = useState("");
    const [snackOpen, setSnackOpen] = useState(false);
    const [snackMsg, setSnackMsg] = useState("");

    const validationSchema = Yup.object({
        email: Yup.string().email("Invalid email").required("Required"),
        password: Yup.string().min(6, "Min 6 characters").required("Required"),
    });

    const handleFormSubmit = (values) => {
        dispatch(loginUser({ email: values.email, password: values.password }));
    };

    const handleForgotPasswordSubmit = () => {
        setForgotDialogOpen(false);
        setSnackMsg(`Password reset link sent to ${forgotEmail}`);
        setSnackOpen(true);
        setForgotEmail("");
    };

    useEffect(() => {
        if (isAuthenticated && role) {
            navigate(role === "Admin" ? "/admindashboard" : "/userdashboard");
        }
        if (error) {
            setSnackMsg(typeof error === "string" ? error : "Login failed");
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
                <Typography variant="h2" textAlign={"center"} fontWeight={600}>Login</Typography>
                <Formik
                    initialValues={{ email: "", password: "" }}
                    validationSchema={validationSchema}
                    onSubmit={handleFormSubmit}
                >
                    {({ errors, touched }) => (
                        <Form>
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

                            <Box textAlign="right" mb={1}>
                                <Link component="button" underline="hover" onClick={() => setForgotDialogOpen(true)}>
                                    Forgot Password?
                                </Link>
                            </Box>

                            <Button fullWidth type="submit" variant="contained"
                                sx={{
                                    mt: 3, color: "white", backgroundColor: "black",
                                    transition: 'all 0.3s ease-in-out',
                                    '&:hover': {
                                        backgroundColor: 'white',
                                        color: 'black',
                                        borderColor: 'black',
                                        border: '2px solid black'
                                    },
                                }}>
                                Login
                            </Button>
                        </Form>
                    )}
                </Formik>

                <Dialog open={forgotDialogOpen} onClose={() => setForgotDialogOpen(false)}>
                    <DialogTitle>Reset Password</DialogTitle>
                    <DialogContent>
                        <TextField
                            autoFocus
                            margin="dense"
                            label="Enter your email"
                            type="email"
                            fullWidth
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setForgotDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleForgotPasswordSubmit} disabled={!forgotEmail}>
                            Send Reset Link
                        </Button>
                    </DialogActions>
                </Dialog>

                <Snackbar
                    open={snackOpen}
                    autoHideDuration={3000}
                    onClose={() => setSnackOpen(false)}
                    message={snackMsg}
                />
            </Box>
        </Box>
    );
};

export default Login;
