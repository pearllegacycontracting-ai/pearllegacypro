type ProcessStepProps = {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
};

export default function ProcessStep({
  number,
  title,
  description,
  isLast = false,
}: ProcessStepProps) {
  return (
    <div className="relative flex gap-6 md:gap-10">
      <div className="flex flex-col items-center">
        <span className="font-display text-2xl md:text-3xl text-gold leading-none">
          {number}
        </span>
        {!isLast && (
          <span className="w-px flex-1 bg-gradient-to-b from-gold/50 to-gold/0 mt-4" />
        )}
      </div>
      <div className={`pb-14 ${isLast ? "pb-0" : ""}`}>
        <h3 className="text-xl md:text-2xl font-display text-clean-white mb-3">
          {title}
        </h3>
        <p className="text-soft-gray/80 leading-relaxed max-w-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
