import { useState } from "react";
import { Button, Field, Input, Modal } from "../ui";

export default function AddJobModal({ open, onClose, onSave }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    date: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
    setForm({ company: "", role: "", location: "", salary: "", date: "" });
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add application"
      description="Save a role to your Applied column."
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Company" htmlFor="job-company">
          <Input
            id="job-company"
            name="company"
            placeholder="e.g. Stripe"
            value={form.company}
            onChange={handleChange}
            required
          />
        </Field>
        <Field label="Role" htmlFor="job-role">
          <Input
            id="job-role"
            name="role"
            placeholder="e.g. Frontend Engineer"
            value={form.role}
            onChange={handleChange}
            required
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Location" htmlFor="job-location">
            <Input
              id="job-location"
              name="location"
              placeholder="e.g. Bangalore"
              value={form.location}
              onChange={handleChange}
              required
            />
          </Field>
          <Field label="Compensation" htmlFor="job-salary">
            <Input
              id="job-salary"
              name="salary"
              placeholder="e.g. 18 LPA"
              value={form.salary}
              onChange={handleChange}
            />
          </Field>
        </div>
        <Field label="Applied date" htmlFor="job-date">
          <Input
            id="job-date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </Field>

        <div className="flex justify-end gap-2.5 pt-3">
          <Button variant="line" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="blue">
            Save Job
          </Button>
        </div>
      </form>
    </Modal>
  );
}
