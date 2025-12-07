import React, { useEffect } from "react";
import { Modal, Form, Input, Button } from "antd";

export default function UserModal({ open, editing, onClose, onCreate, onUpdate }) {
  const [form] = Form.useForm();

  // Prefill form when editing
  useEffect(() => {
    if (editing) {
      form.setFieldsValue({
        first_name: editing.first_name,
        last_name: editing.last_name,
        email: editing.email,
        avatar: editing.avatar,
      });
    } else {
      form.resetFields();
    }
  }, [editing, form]);

  const handleSubmit = (values) => {
    if (editing) {
      onUpdate(editing.id, values);
    } else {
      onCreate(values);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      title={editing ? "Edit User" : "Create New User"}
      onCancel={onClose}
      footer={null}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        {/* First Name */}
        <Form.Item
          label="First Name"
          name="first_name"
          rules={[
            { required: true, message: "Please enter first name" },
            { min: 2, message: "First name must be at least 2 characters" }
          ]}
        >
          <Input placeholder="Please enter first name" />
        </Form.Item>

        {/* Last Name */}
        <Form.Item
          label="Last Name"
          name="last_name"
          rules={[
            { required: true, message: "Please enter last name" },
            { min: 2, message: "Last name must be at least 2 characters" }
          ]}
        >
          <Input placeholder="Please enter last name" />
        </Form.Item>

        {/* Email */}
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter email" },
            { type: "email", message: "Please enter a valid email address" }
          ]}
        >
          <Input placeholder="Please enter email" />
        </Form.Item>

        {/* Avatar / Profile Image Link */}
        <Form.Item
          label="Profile Image Link"
          name="avatar"
          rules={[
            { required: true, message: "Please enter profile image link" },
            { type: "url", message: "Please enter a valid URL" },
          ]}
        >
          <Input placeholder="Please enter profile image link" />
        </Form.Item>

        {/* Buttons */}
        <Form.Item className="text-right mt-6">
          <Button onClick={onClose} style={{ marginRight: 10 }}>
            Cancel
          </Button>

          <Button type="primary" htmlType="submit">
            {editing ? "Update" : "Submit"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}
