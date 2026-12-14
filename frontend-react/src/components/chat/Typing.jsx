export default function Typing() {
  return (
    <div className="flex gap-1.5 p-3">
      <span className="h-2 w-2 rounded-full bg-brand animate-bounce" />
      <span className="h-2 w-2 rounded-full bg-brand animate-bounce [animation-delay:150ms]" />
      <span className="h-2 w-2 rounded-full bg-brand animate-bounce [animation-delay:300ms]" />
    </div>
  );
}
