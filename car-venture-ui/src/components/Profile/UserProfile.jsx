import React, { useState, useEffect } from "react";
import {
  Avatar,
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  IconButton,
  Divider,
  useMediaQuery,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useTheme } from "@mui/material/styles";
import userService from "../../Services/userService";

const UserProfile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("authToken");

  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId || !token) {
      setError("User not authenticated.");
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const data = await userService.getUserById(userId, token);
        setUser(data);
        setAddress(data.Address || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId, token]);

  const handleEditClick = () => setIsEditing(true);

  const handleSaveClick = async () => {
    setSaving(true);
    try {
      await userService.updateUserAddress(userId, address, token);
      setIsEditing(false);
      setUser((prev) => ({ ...prev, address }));
    } catch (err) {
      alert("Failed to update address: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box minHeight="100vh" display="flex" justifyContent="center" alignItems="center">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box minHeight="100vh" display="flex" justifyContent="center" alignItems="center">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  if (!user) {
    return (
      <Box minHeight="100vh" display="flex" justifyContent="center" alignItems="center">
        <Typography color="text.secondary">User data not available.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#eeeeee" }}>
      <Container
        maxWidth="md"
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: isMobile ? 3 : 5,
            bgcolor: "white",
            color: "black",
            borderRadius: 4,
            width: "100%",
            maxWidth: 600,
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
            border: "1px solid #e0e0e0",
          }}
        >
          {/* Avatar, Name, Email */}
          <Box display="flex" flexDirection="column" alignItems="center" mb={4}>
            <Avatar sx={{ bgcolor: "#f0f0f0", color: "black", width: 90, height: 90, fontSize: 36 }}>
              {user.Email?.charAt(0)?.toUpperCase() || "?"}
            </Avatar>
            <Typography variant="h5" fontWeight={600} mt={2}>
              {user.UserName.toUpperCase()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.Email}
            </Typography>
          </Box>

          <Divider sx={{ mb: 4, bgcolor: "#ccc" }} />

          {/* Phone Number */}
          <Box mb={3}>
            <Typography variant="subtitle2" color="text.secondary" fontWeight={500} gutterBottom>
              Phone Number
            </Typography>
            <Typography variant="body1" fontWeight={400}>
              {user.PhoneNumber}
            </Typography>
          </Box>

          {/* Address */}
          <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="subtitle2" color="text.secondary" fontWeight={500}>
                Address
              </Typography>
              {!isEditing && (
                <IconButton size="small" onClick={handleEditClick} sx={{ color: "grey" }}>
                  <EditIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

            {isEditing ? (
              <TextField
                fullWidth
                variant="outlined"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                sx={{ mt: 1 }}
              />
            ) : (
              <Typography mt={1} fontWeight={400}>
                {address || "Not provided"}
              </Typography>
            )}
          </Box>

          {/* Save Button */}
          {isEditing && (
            <Box mt={4} textAlign={isMobile ? "center" : "right"}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveClick}
                disabled={saving}
                sx={{ borderRadius: "20px", px: 4 }}
              >
                {saving ? "Saving..." : "Save Change"}
              </Button>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default UserProfile;
