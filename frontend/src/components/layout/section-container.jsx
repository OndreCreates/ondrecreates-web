export default function SectionContainer({ id, className = "", children }) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        {children}
      </div>
    </section>
  );
}
