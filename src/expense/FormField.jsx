export default function FormField({ id, label, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
        {label}{" "}
        {optional ? (
          <span className="font-normal text-muted lowercase">(optional)</span>
        ) : (
          <span className="text-danger">*</span>
        )}
      </label>
      {children}
    </div>
  );
}