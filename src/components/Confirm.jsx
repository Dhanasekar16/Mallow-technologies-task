import React, { useState } from "react";
import { Modal, Button } from "antd";

export default function Confirm({ children, onConfirm }) {
  const [open, setOpen] = useState(false);

  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  return (
    <>
      {children(show)}

      <Modal
        title="Confirm Delete"
        open={open}
        onCancel={hide}
        footer={[
          <Button key="cancel" onClick={hide}>
            Cancel
          </Button>,
          <Button
            key="delete"
            danger
            type="primary"
            onClick={() => {
              onConfirm();
              hide();
            }}
          >
            Delete
          </Button>,
        ]}
        centered
      >
        <p>Are you sure you want to delete this user?</p>
      </Modal>
    </>
  );
}
