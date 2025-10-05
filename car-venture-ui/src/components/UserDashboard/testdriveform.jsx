import React, { useEffect, useState } from "react";
import {
  Box, Button, MenuItem, Paper, TextField, Typography, Snackbar, Alert, AlertTitle
} from "@mui/material";
import { useSelector } from "react-redux";
import { getBookedSlots, postTestDrive } from "../../Services/testdriveServices";

const TestDriveForm = ({ carName, onBack }) => {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);

  const userId = useSelector((state) => state.auth.userId);
  const carId = useSelector((state) => state.car.carId);

  const allSlots = ["10:00 AM", "12:00 PM", "03:00 PM", "05:00 PM"];

  useEffect(() => {
    const fetchBookedSlots = async () => {
      if (carId && date) {
        const slots = await getBookedSlots(carId, date);
        setBookedSlots(slots);
      }
    };

    fetchBookedSlots();
  }, [carId, date]);

  const handleSubmit = async () => {
    const testDriveData = {
      carId: carId,
      customerUserId: userId,
      testDriveDate: new Date(date).toISOString(),
      timeSlot: slot,
      status: "booked",
    };

    try {
      await postTestDrive(testDriveData);
      setShowSuccessAlert(true);
      setTimeout(() => onBack(), 3000); // auto go back after success
    } catch (error) {
      setShowErrorAlert(true);
    }
  };

  return (
    <Paper sx={{ p: 4, borderRadius: 3 }}>
      <Box sx={{ mt: 4 }}>
        <Button variant="outlined" onClick={onBack} sx={{ mb: 2 }}>
          ← Back
        </Button>

        <Typography variant="h6" gutterBottom>
          Book Test Drive for {carName}
        </Typography>

        <TextField
          fullWidth
          type="date"
          label="Select Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }}
          inputProps={{
            min: new Date().toISOString().split("T")[0],
            max: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
              .toISOString()
              .split("T")[0],
          }}
        />

        <TextField
          select
          fullWidth
          label="Select Slot"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
          sx={{ mb: 2 }}
          disabled={!date}
        >
          {allSlots.map((time) => (
            <MenuItem
              key={time}
              value={time}
              disabled={bookedSlots.includes(time)}
            >
              {time} {bookedSlots.includes(time) ? "(Booked)" : ""}
            </MenuItem>
          ))}
        </TextField>

        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </Box>

      <Snackbar
        open={showSuccessAlert}
        autoHideDuration={4000}
        onClose={() => setShowSuccessAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert severity="success" onClose={() => setShowSuccessAlert(false)}>
          <AlertTitle>Booking Confirmed</AlertTitle>
          Test Drive for <strong>{carName}</strong> on <strong>{date}</strong> at <strong>{slot}</strong> has been booked.
        </Alert>
      </Snackbar>

      <Snackbar
        open={showErrorAlert}
        autoHideDuration={4000}
        onClose={() => setShowErrorAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert severity="error" onClose={() => setShowErrorAlert(false)}>
          <AlertTitle>Error</AlertTitle>
          Failed to book test drive — <strong>please try again later.</strong>
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default TestDriveForm;
