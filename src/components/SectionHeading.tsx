type SectionHeadingProps = {
  id: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-slate-950 text-balance md:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}
