export default function FormField({ id, label, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
        {label}{" "}
        {optional ? (
          <span className="font-normal text-[#6B7280] lowercase">(optional)</span>
        ) : (
          <span className="text-[#DC2626]">*</span>
        )}
      </label>
      {children}
    </div>
  );
}