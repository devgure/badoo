// web-admin/pages/admin/users.tsx
import React from 'react';
import { List, Datagrid, TextField, EmailField, DateField, EditButton } from 'react-admin';

export const UserList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" />
      <EmailField source="email" />
      <TextField source="gender" />
      <DateField source="birthDate" />
      <DateField source="createdAt" />
      <EditButton />
    </Datagrid>
  </List>
);