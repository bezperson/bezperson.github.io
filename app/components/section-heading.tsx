// The title and lead that open a section. Titles may carry <em> for the accent colour.
export function SectionHeading({
  title,
  lead,
  center = false,
  className = "",
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <h2 className="display text-4xl sm:text-5xl">{title}</h2>
      {lead && <p className={`lead mt-5 ${center ? "mx-auto" : ""} max-w-2xl`}>{lead}</p>}
    </div>
  );
}
