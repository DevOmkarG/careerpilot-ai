import { useNavigate } from "react-router-dom";
import { Button, Eyebrow } from "./ui";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-screen items-center justify-center bg-paper px-6">
      <div className="max-w-4xl text-center">
        <Eyebrow dot className="mb-5">
          AI resume analyzer
        </Eyebrow>

        <h1 className="font-serif text-[46px] leading-[0.98] tracking-[-0.025em] text-ink md:text-[78px]">
          Build a resume recruiters{" "}
          <em className="italic text-brand">can&apos;t ignore.</em>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-ink-2">
          Get ATS score, career category, AI review, missing skills and practical suggestions in
          seconds.
        </p>

        <div className="mt-9 flex justify-center">
          <Button variant="blue" size="lg" arrow onClick={() => navigate("/upload")}>
            Analyze Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
