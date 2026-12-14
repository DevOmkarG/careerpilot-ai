import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Building2,
  Download,
  LogOut,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Input,
  Logo,
  PageTitle,
  SkeletonCard,
  StatCard,
  Table,
} from "../components/ui";

const API = "https://careerpilot-ai-skk5.onrender.com";

export default function OfficerDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    async function loadStudents() {
      try {
        const res = await axios.get(`${API}/officer/students`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (active) setData(res.data);
      } catch (err) {
        console.error(err);
      }
      if (active) setLoading(false);
    }
    loadStudents();
    return () => {
      active = false;
    };
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    navigate("/login");
  }

  function exportCsv(rows) {
    const header = ["Name", "Email", "ATS Score", "Plan", "Status"];
    const lines = rows.map((s) => {
      const hasScore = s.latest_ats_score != null;
      const status = hasScore ? (s.latest_ats_score >= 70 ? "Ready" : "Needs work") : "Pending";
      return [
        `"${(s.name || "").replace(/"/g, '""')}"`,
        `"${(s.email || "").replace(/"/g, '""')}"`,
        hasScore ? `${s.latest_ats_score}%` : "Not analyzed",
        s.plan === "pro" ? "Pro" : "Free",
        status,
      ].join(",");
    });
    const csv = [header.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <header className="border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <Link to="/" aria-label="CareerPilot home">
            <Logo subtitle="Campus placement portal" />
          </Link>
          <Button variant="line" size="sm" icon={<LogOut size={15} />} onClick={logout}>
            Log out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8">
        {loading ? (
          <div className="space-y-6">
            <SkeletonCard lines={2} />
            <div className="grid gap-5 md:grid-cols-3">
              <SkeletonCard lines={1} />
              <SkeletonCard lines={1} />
              <SkeletonCard lines={1} />
            </div>
            <SkeletonCard lines={4} />
          </div>
        ) : !data ? (
          <Alert tone="error" title="Could not load placement dashboard">
            Make sure you&apos;re logged in as a placement officer.
          </Alert>
        ) : (
          <OfficerContent
            data={data}
            search={search}
            setSearch={setSearch}
            onExportCsv={exportCsv}
          />
        )}
      </main>
    </div>
  );
}

function OfficerContent({ data, search, setSearch, onExportCsv }) {
  const filtered = data.students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  const scored = data.students.filter((s) => s.latest_ats_score != null);
  const avgScore =
    scored.length > 0
      ? Math.round(scored.reduce((sum, s) => sum + s.latest_ats_score, 0) / scored.length)
      : 0;

  const readyCount = scored.filter((s) => s.latest_ats_score >= 70).length;

  return (
    <div className="space-y-8">
      <PageTitle
        badge="Placement cell"
        title={data.college_name}
        subtitle={
          <span className="inline-flex items-center gap-2">
            <Building2 size={15} className="text-muted" aria-hidden="true" />
            College Code:{" "}
            <Badge variant="surface" className="font-mono">
              {data.college_code}
            </Badge>
          </span>
        }
      />

      <div className="grid gap-5 md:grid-cols-3">
        <StatCard
          icon={<Users size={18} />}
          title="Total Students"
          value={data.total_students}
        />
        <StatCard
          icon={<TrendingUp size={18} />}
          title="Average ATS Score"
          value={`${avgScore}%`}
        />
        <StatCard
          icon={<ShieldCheck size={18} />}
          title="Interview-Ready (70%+)"
          value={readyCount}
        />
      </div>

      <Card padding="none" className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-5 sm:p-6">
          <div>
            <h2 className="font-serif text-[28px] leading-tight text-ink">Students</h2>
            <p className="text-[13.5px] text-muted">
              Showing {filtered.length} of {data.students.length} enrolled students
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                placeholder="Search name or email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-64 pl-10"
              />
            </div>
            <Button
              variant="line"
              size="sm"
              icon={<Download size={15} />}
              onClick={() => onExportCsv(filtered)}
            >
              Export CSV
            </Button>
          </div>
        </div>

        <Table
          className="rounded-none border-0"
          columns={[
            { label: "Name" },
            { label: "Email" },
            { label: "ATS Score" },
            { label: "Plan" },
            { label: "Status" },
          ]}
        >
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-5 py-12 text-center text-muted">
                No students found.
              </td>
            </tr>
          ) : (
            filtered.map((s) => {
              const hasScore = s.latest_ats_score != null;
              const isReady = hasScore && s.latest_ats_score >= 70;
              return (
                <tr key={s.email} className="transition-colors hover:bg-paper/60">
                  <td className="px-5 py-4 font-medium text-ink">{s.name}</td>
                  <td className="px-5 py-4 text-ink-2">{s.email}</td>
                  <td className="px-5 py-4">
                    {hasScore ? (
                      <span className="font-medium text-ink tabular-nums">
                        {s.latest_ats_score}%
                      </span>
                    ) : (
                      <span className="text-muted">Not analyzed yet</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={s.plan === "pro" ? "amber" : "neutral"} size="sm">
                      {s.plan === "pro" ? "Pro" : "Free"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    {hasScore ? (
                      <Badge variant={isReady ? "green" : "amber"} size="sm">
                        {isReady ? <ShieldCheck size={13} /> : <ShieldAlert size={13} />}
                        {isReady ? "Ready" : "Needs work"}
                      </Badge>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </Table>
      </Card>
    </div>
  );
}
