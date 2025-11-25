import { useState } from "react";

import Item from "./components/Item";

import Header from "./components/Header";

import Form from "./components/Form";

import { useApp } from "./ThemedApp";

import { Box, Container } from "@mui/material";

export default function App() {
  const { showForm, setGlobalMessage } = useApp();

  const [data, setData] = useState([
    {
      id: 3,
      content: "Hello, World",
      name: "mie mie",
    },
    {
      id: 2,
      content: "Hello, Yangon",
      name: "ni ni",
    },
    {
      id: 1,
      content: "Hello, Mandalay",
      name: "phyu phyu",
    },
  ]);

  const remove = (id) => {
    setData(
      data.filter((item) => {
        return item.id !== id;
      })
    );
    setGlobalMessage("An item deleted");
  };

  const add = (content, name) => {
    const id = data[0].id + 1;
    setData([{ id, content, name }, ...data]);
    setGlobalMessage("An item added");
  };

  return (
    <Box>
      <Header />

      <Container maxWidth="sm" sx={{ mt: 4 }}>
        {showForm && <Form add={add} />}
        {data.map((item) => {
          return <Item key={item.id} item={item} remove={remove} />;
        })}
      </Container>
    </Box>
  );
}
