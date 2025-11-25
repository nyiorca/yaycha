import { createContext, useState, useContext, useMemo, useEffect } from "react";

import { QueryClientProvider, QueryClient } from "react-query";

import App from "./App";

import {
  CssBaseline,
  ThemeProvider,
  createTheme,
  Snackbar,
} from "@mui/material";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { deepPurple, grey } from "@mui/material/colors";
//import AppDrawer from "./components/AppDrawer";
import Template from "./Template";

import Home from "./pages/Home";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Profile from "./pages/Profile";

import Comments from "./pages/Comments";

import Likes from "./pages/Likes";

import Search from "./pages/Search";

import Notis from "./pages/Notis";

import { fetchVerify } from "./libs/fetcher";

import AppSocket from "./AppSocket";

const AppContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  return useContext(AppContext);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/profile/:id",
        element: <Profile />,
      },
      {
        path: "/comments/:id",
        element: <Comments />,
      },
      {
        path: "/likes/:id/:type",
        element: <Likes />,
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "/notis",
        element: <Notis />,
      },
    ],
  },
]);

// eslint-disable-next-line react-refresh/only-export-components
export const queryClient = new QueryClient();

export default function ThemedApp() {
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState("dark");

  const [auth, setAuth] = useState(true);
  const [showDrawer, setShowDrawer] = useState(false);
  const [globalMessage, setGlobalMessage] = useState(null);

  useEffect(() => {
    fetchVerify().then((user) => {
      if (user) {
        setAuth(user);
      }
    });
  }, []);

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,
        primary: deepPurple,
        banner: mode === "dark" ? grey[800] : grey[200],

        text: {
          fade: grey[500],
        },
      },
    });
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <AppContext.Provider
        value={{
          showForm,
          setShowForm,
          mode,
          setMode,
          showDrawer,
          setShowDrawer,
          globalMessage,
          setGlobalMessage,
          auth,
          setAuth,
        }}
      >
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <AppSocket />
        </QueryClientProvider>

        <CssBaseline />
      </AppContext.Provider>
    </ThemeProvider>
  );
}
