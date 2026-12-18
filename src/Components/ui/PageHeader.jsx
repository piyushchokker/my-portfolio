export default function PageHeader({ title, description }) {
  return (
    <header className="container-page pb-12 pt-14 sm:pt-20">
      <h1 className="text-[28px] tracking-tight sm:text-[32px]">{title}</h1>
      {description && <p className="mt-3 max-w-[60ch] text-body">{description}</p>}
    </header>
  );
}
