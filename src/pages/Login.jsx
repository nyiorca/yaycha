import { Alert, Box, TextField, Typography, Button } from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useApp } from "../ThemedApp";

import { useState, useRef } from "react";

import { postLogin } from "../libs/fetcher";

import { useMutation } from "react-query";

export default function Login() {
  const { setAuth } = useApp();

  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const usernameInput = useRef();
  const passwordInput = useRef();

  const handleSubmit = () => {
    const username = usernameInput.current.value;
    const password = passwordInput.current.value;

    if (!username || !password) {
      setError("username and password required");
      return false;
    }

    login.mutate({ username, password });
  };

  const login = useMutation(
    async ({ username, password }) => postLogin(username, password),
    {
      onError: async () => {
        setError("Incorrect username and password");
      },
      onSuccess: async (result) => {
        setAuth(result.user);
        localStorage.setItem("token", result.token);
        navigate("/");
      },
    }
  );

  return (
    <Box>
      <Typography variant="h3">Login</Typography>
      {error && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", mt: 2, gap: 1 }}>
          <TextField
            placeholder="User Name"
            fullWidth
            inputRef={usernameInput}
          />
          <TextField
            type="password"
            placeholder="Password"
            fullWidth
            inputRef={passwordInput}
          />
          <Button type="submit" variant="contained" fullWidth>
            Login
          </Button>
        </Box>
      </form>
    </Box>
  );
}
