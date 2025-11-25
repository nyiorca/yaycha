import { Alert, Avatar, Box, Typography } from "@mui/material";

import { pink } from "@mui/material/colors";

import { useQuery } from "react-query";

import { fetchUser } from "../libs/fetcher";

import { useParams } from "react-router-dom";
import { Alarm } from "@mui/icons-material";

export default function Profile() {
  const { id } = useParams();

  const { isLoading, isError, error, data } = useQuery(
    `users/${id}`,
    async () => fetchUser(id)
  );

  if (isError) {
    return (
      <Box>
        <Alert severity="warning">{error.message}</Alert>
      </Box>
    );
  }

  if (isLoading) {
    return <Box sx={{ textAlign: "center" }}>Loading...</Box>;
  }

  return (
    <Box>
      <Box sx={{ height: 150, borderRadius: 4, bgcolor: "banner" }}></Box>

      <Box
        sx={{
          mb: 2,
          mt: "-60px",
          display: "flex",
          flexDirection: "column",
          gap: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Avatar sx={{ height: 100, width: 100, bgcolor: pink[500] }}></Avatar>
        <Box sx={{ textAlign: "center" }}>
          <Typography>{data.name}</Typography>
          <Typography sx={{ fontSize: "0.8em", color: "text.fade" }}>
            {data.bio}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
