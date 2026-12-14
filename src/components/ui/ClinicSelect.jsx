import { CLINIC_OPTIONS } from "../../utils/leadContext";

export default function ClinicSelect({ id, value, onChange, className }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
        Preferred Clinic
      </label>
      <select
        id={id}
        required
        value={value}
        onChange={onChange}
        className={
          className ||
          "w-full rounded-xl border border-line bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
        }
      >
        <option value="">Select your nearest clinic</option>
        {CLINIC_OPTIONS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
