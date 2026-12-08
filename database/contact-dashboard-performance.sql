ALTER TABLE contacts
  ADD KEY contacts_status_created_index (status, created_at, id);
