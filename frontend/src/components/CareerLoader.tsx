interface CareerLoaderProps {
  label: string;
}

export default function CareerLoader({ label }: CareerLoaderProps) {
  return (
    <div role="status" aria-live="polite" className="flex w-full items-center justify-center py-6">
      <span
        aria-hidden="true"
        className="h-12 w-12 rounded-full border-4 border-[#217EB9]/15 border-t-[#00BDD0] motion-safe:animate-spin"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
