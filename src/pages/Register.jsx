import { Box, Alert, TextField, Typography, Button } from "@mui/material";

import { useRef, useState } from "react";

import { useMutation } from "react-query";

import { postUser } from "../libs/fetcher";

import { useNavigate } from "react-router-dom";

import { useApp } from "../ThemedApp";

export default function Register() {
  const { setGlobalMessage } = useApp();

  const nameInput = useRef();
  const usernameInput = useRef();
  const bioInput = useRef();
  const passwordInput = useRef();

  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = () => {
    const name = nameInput.current.value;
    const username = usernameInput.current.value;
    const bio = bioInput.current.value;
    const password = passwordInput.current.value;

    if (!name || !username || !password) {
      setError("name, username and password required");
      return false;
    }

    create.mutate({ name, username, bio, password });
  };

  const create = useMutation(async (data) => postUser(data), {
    onError: async () => {
      setError("Can not create account");
    },
    onSuccess: async () => {
      setGlobalMessage("Account created");
      navigate("/login");
    },
  });

  return (
    <Box>
      <Typography variant="h3">Register</Typography>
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
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 2 }}>
          <TextField placeholder="Name" fullWidth inputRef={nameInput} />
          <TextField
            placeholder="User name"
            fullWidth
            inputRef={usernameInput}
          />
          <TextField placeholder="Bio" fullWidth inputRef={bioInput} />
          <TextField
            type="password"
            placeholder="Password"
            fullWidth
            inputRef={passwordInput}
          />
          <Button type="submit" fullWidth variant="contained">
            Register
          </Button>
        </Box>
      </form>
    </Box>
  );
}
