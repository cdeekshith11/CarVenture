import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  MenuItem,
  TextField,
  Typography,
  CircularProgress,
  Divider,
  Stack,
  Alert
} from "@mui/material";
import { getBookedSlots, updateTestDrive } from "../../Services/testdriveServices";

const ChangeDateDialog = ({ open, selectedCar, onClose, onSubmit, setRefresh }) => {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const carId = selectedCar?.carId;
  const testDriveId = selectedCar?.id;
  const originalDate = selectedCar?.originalDate ? new Date(selectedCar.originalDate).toISOString().split('T')[0] : null;
  const originalSlot = selectedCar?.originalSlot;

  const allSlots = [
    { value: "10:00 AM", label: "Morning (10:00 AM)" },
    { value: "12:00 PM", label: "Noon (12:00 PM)" },
    { value: "03:00 PM", label: "Afternoon (03:00 PM)" },
    { value: "05:00 PM", label: "Evening (05:00 PM)" }
  ];
  

  // Reset states when dialog opens
  useEffect(() => {
    if (open) {
      setDate(originalDate || "");
      setSlot(originalSlot || "");
      setError(null);
      setSuccess(false);
    }
  }, [open, originalDate, originalSlot]);

  useEffect(() => {
    const fetchBookedSlots = async () => {
      if (carId && date) {
        setIsLoading(true);
        try {
          const slots = await getBookedSlots(carId, date);
          setBookedSlots(slots);
        } catch (err) {
          console.error("Error fetching booked slots:", err);
          setError("Failed to load available slots");
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchBookedSlots();
  }, [carId, date]);

  const handleSubmit = async () => {
    if (!date || !slot) {
      setError("Please select both date and time slot");
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const formattedDate = new Date(date).toISOString();
      await updateTestDrive(testDriveId, {
        testDriveDate: formattedDate,
        timeSlot: slot,
        status: "booked"
      });
      
      setSuccess(true);
      setRefresh(true);
      setTimeout(() => {
        onSubmit(); // Refresh parent component
        onClose(); // Close dialog
      }, 1500);
    } catch (error) {
      console.error("Update error:", error);
      setError(error.response?.data?.message || "Failed to update test drive");
    } finally {
      setIsLoading(false);
    }
  };

  const isSlotBooked = (time) => {
    return bookedSlots.includes(time) && !(date === originalDate && time === originalSlot);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" fontWeight="bold">
          Reschedule Test Drive
        </Typography>
        <Typography variant="subtitle2" color="text.secondary">
          {selectedCar?.model || "Selected Car"}
        </Typography>
      </DialogTitle>
      
      <Divider />
      
      <DialogContent>
        <Stack spacing={3} sx={{ pt: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">Test drive updated successfully!</Alert>}

          <TextField
            fullWidth
            type="date"
            label="Select Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            inputProps={{
              min: new Date().toISOString().split("T")[0],
              max: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                .toISOString()
                .split("T")[0],
            }}
            disabled={isLoading}
          />

          <TextField
            select
            fullWidth
            label={isLoading ? "Loading available slots..." : "Available Time Slots"}
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            disabled={!date || isLoading}
          >
            {allSlots.map(({ value, label }) => (
              <MenuItem 
                key={value} 
                value={value} 
                disabled={isSlotBooked(value)}
                sx={{
                  backgroundColor: date === originalDate && value === originalSlot ? 
                    'rgba(255, 152, 0, 0.1)' : 'inherit',
                  fontWeight: date === originalDate && value === originalSlot ? 
                    'bold' : 'normal'
                }}
              >
                {label}
                {isSlotBooked(value) && " (Booked)"}
                {date === originalDate && value === originalSlot && " (Your Current Slot)"}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 3 }}>
        <Button 
          onClick={onClose} 
          variant="outlined"
          sx={{ minWidth: 100 }}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          disabled={isLoading || success}
          sx={{ minWidth: 100 }}
          startIcon={isLoading ? <CircularProgress size={20} /> : null}
        >
          {isLoading ? "Saving..." : "Confirm Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ChangeDateDialog;