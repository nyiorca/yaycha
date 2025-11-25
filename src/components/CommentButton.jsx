import { Button, ButtonGroup, IconButton } from "@mui/material";

import { ChatBubbleOutline as CommentBtn } from "@mui/icons-material";

export default function CommentButton({ item, comment }) {
  return (
    <>
      {!comment && (
        <ButtonGroup>
          <IconButton size="small">
            <CommentBtn fontSize="small" color="info" />
          </IconButton>
          <Button variant="text" size="small" sx={{ color: "text.fade" }}>
            {item.comments.length}
          </Button>
        </ButtonGroup>
      )}
    </>
  );
}
