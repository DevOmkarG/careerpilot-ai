import { CircleAlert } from "lucide-react";
import { Badge, Card, Eyebrow } from "./ui";

export default function MissingSkills({ skills = [] }) {
  return (
    <Card padding="lg">
      <div className="mb-6 flex items-center gap-3">
        <CircleAlert className="text-brand" size={20} aria-hidden="true" />
        <div>
          <Eyebrow>Skill gaps</Eyebrow>
          <h2 className="mt-1 font-serif text-[28px] leading-tight text-ink">Missing Skills</h2>
        </div>
      </div>

      {skills.length === 0 ? (
        <p className="text-[14.5px] font-medium text-green">
          Excellent — no missing skills detected.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <Badge key={index} variant="missing">
              + {skill}
            </Badge>
          ))}
        </div>
      )}
    </Card>
  );
}
