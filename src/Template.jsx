import { Outlet } from "react-router-dom";

import { Box, Container, Snackbar } from "@mui/material";

import Header from "./components/Header";

import AppDrawer from "./components/AppDrawer";

import { useApp } from "./ThemedApp";

export default function Template() {
  const { globalMessage, setGlobalMessage } = useApp();

  return (
    <Box>
      <Header />
      <AppDrawer />
      <Container sx={{ mt: 4 }} maxWidth="sm">
        <Outlet />
      </Container>

      <Snackbar
        anchorOrigin={{
          horizontal: "center",
          vertical: "bottom",
        }}
        open={Boolean(globalMessage)}
        autoHideDuration={6000}
        onClose={() => {
          setGlobalMessage(null);
        }}
        message={globalMessage}
      />
    </Box>
  );
}
