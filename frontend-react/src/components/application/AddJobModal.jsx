import { useState } from "react";
import { Button, Field, Input, Modal, Select } from "../ui";

const STATUS_OPTIONS = ["Saved", "Applied", "Interview", "Offer"];

export default function AddJobModal({ open, onClose, onSave, saving = false }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    source: "",
    status: "Saved",
    date: new Date().toISOString().slice(0, 10),
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
    setForm({
      company: "",
      role: "",
      location: "",
      salary: "",
      source: "",
      status: "Saved",
      date: new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add application"
      description="Track a new opportunity on your board."
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Status" htmlFor="job-status">
            <Select
              id="job-status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Job source" htmlFor="job-source">
            <Input
              id="job-source"
              name="source"
              placeholder="e.g. LinkedIn, Indeed, Naukri"
              value={form.source}
              onChange={handleChange}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Location" htmlFor="job-location">
            <Input
              id="job-location"
              name="location"
              placeholder="e.g. Bangalore / Remote"
              value={form.location}
              onChange={handleChange}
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

        <Field label="Application date" htmlFor="job-date">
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
          <Button type="submit" variant="blue" disabled={saving}>
            {saving ? "Saving…" : "Save application"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
