import React, { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Typography, Box, CircularProgress,
  Avatar, Chip, Grid, Card, CardHeader, CardContent,
  ToggleButtonGroup, ToggleButton, IconButton
} from "@mui/material";
import { styled } from '@mui/material/styles';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  DirectionsCar as CarIcon,
  Person as PersonIcon,
  Event as DateIcon,
  Schedule as TimeIcon,
  Done as DoneIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { getTestDrives, updateTestDriveStatus } from "../../../Services/testdriveServices";
import { getUserById } from "../../../Services/userService";
import { getCarById } from "../../../Services/carServices";

// Styled Chip for status
const StatusChip = styled(Chip)(({ theme, status }) => ({
  fontWeight: 600,
  ...(status === 'completed' && {
    backgroundColor: theme.palette.success.light,
    color: theme.palette.success.dark,
  }),
  ...(status === 'booked' && {
    backgroundColor: theme.palette.info.light,
    color: theme.palette.info.dark,
  }),
  ...(status === 'not completed' && {
    backgroundColor: theme.palette.grey[300],
    color: theme.palette.grey[800],
  }),
}));

const AdminTestDrivePanel = () => {
  const [testDrives, setTestDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("booked");

  const token = localStorage.getItem("token");

  const getData = async () => {
    try {
      setLoading(true);
      const drivesResponse = await getTestDrives();
      const enrichedDrives = [];

      for (const drive of drivesResponse.data) {
        let userName = "Unknown";
        let userEmail = "N/A";
        let carName = "Unknown";
        let carModel = "N/A";

        if (drive.customerUserId) {
          const user = await getUserById(drive.customerUserId, token);
          userName = user?.UserName || userName;
          userEmail = user?.Email || userEmail;
        }

        if (drive.carId) {
          const car = await getCarById(drive.carId);
          carName = car?.carName || carName;
          carModel = car?.model || carModel;
        }

        enrichedDrives.push({ ...drive, userName, userEmail, carName, carModel });
      }

      setTestDrives(enrichedDrives);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await updateTestDriveStatus(id, newStatus);
      setTestDrives((prev) =>
        prev.map((td) =>
          td.testDriveId === id ? { ...td, status: newStatus } : td
        )
      );
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredDrives = testDrives.filter(
    (td) => td.status.toLowerCase() === selectedStatusFilter
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Card elevation={3} sx={{ mb: 3 }}>
        <CardHeader
          title="Test Drive Management"
          subheader="Filter and update test drive requests"
          titleTypographyProps={{ variant: "h5", fontWeight: 600 }}
          subheaderTypographyProps={{ variant: "subtitle1" }}
          sx={{ backgroundColor: (theme) => theme.palette.primary.main, color: "white", p: 3 }}
        />
        <CardContent>
          <ToggleButtonGroup
            value={selectedStatusFilter}
            exclusive
            onChange={(e, val) => val && setSelectedStatusFilter(val)}
            sx={{ mb: 2 }}
          >
            <ToggleButton value="booked">Booked</ToggleButton>
            <ToggleButton value="completed">Completed</ToggleButton>
            <ToggleButton value="not completed">Not Completed</ToggleButton>
          </ToggleButtonGroup>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Showing {filteredDrives.length} result(s)
          </Typography>
        </CardContent>
      </Card>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f4f4f4" }}>
            <TableRow>
              <TableCell><strong>User</strong></TableCell>
              <TableCell><strong>Car</strong></TableCell>
              <TableCell><strong>Schedule</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredDrives.map((td) => (
              <TableRow key={td.testDriveId}>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ mr: 1 }}>
                      <PersonIcon />
                    </Avatar>
                    <Box>
                      <Typography fontWeight={600}>{td.userName}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {td.userEmail}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <CarIcon sx={{ mr: 1 }} color="primary" />
                    <Box>
                      <Typography fontWeight={600}>{td.carName}</Typography>
                      <Typography variant="body2">{td.carModel}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Grid container>
                    <Grid item xs={12} display="flex" alignItems="center">
                      <DateIcon sx={{ mr: 1 }} fontSize="small" />
                      <Typography>
                        {new Date(td.testDriveDate).toLocaleDateString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} display="flex" alignItems="center">
                      <TimeIcon sx={{ mr: 1 }} fontSize="small" />
                      <Typography>{td.timeSlot}</Typography>
                    </Grid>
                  </Grid>
                </TableCell>
                <TableCell>
                  <StatusChip
                    label={td.status}
                    status={td.status.toLowerCase()}
                  />
                </TableCell>
                <TableCell>
                  {selectedStatusFilter === "booked" ? (
                    <>
                      <IconButton
                        color="success"
                        onClick={() => handleStatusUpdate(td.testDriveId, "completed")}
                      >
                        <DoneIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleStatusUpdate(td.testDriveId, "not completed")}
                      >
                        <CloseIcon />
                      </IconButton>
                    </>
                  ) : (
                    <Typography variant="body2" color="text.secondary">No actions</Typography>
                  )}
                </TableCell>
              </TableRow>
            ))}

            {filteredDrives.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                  <Typography color="text.secondary">No test drives found.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdminTestDrivePanel;
