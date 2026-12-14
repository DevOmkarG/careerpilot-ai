import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button, Eyebrow, Logo } from "../components/ui";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center font-sans text-ink">
      <Logo />
      <Eyebrow className="mt-10">Error 404</Eyebrow>
      <h1 className="mt-3 font-serif text-[72px] leading-none tracking-[-0.03em] text-ink sm:text-[92px]">
        404
      </h1>
      <h2 className="mt-3 font-serif text-[32px] leading-tight text-ink">
        You&apos;ve drifted off <em className="italic text-brand">course.</em>
      </h2>
      <p className="mt-3 max-w-sm text-[15.5px] leading-relaxed text-ink-2">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button
        variant="dark"
        size="lg"
        icon={<ArrowLeft size={16} />}
        onClick={() => navigate("/")}
        className="mt-8"
      >
        Back to home
      </Button>
    </div>
  );
}
