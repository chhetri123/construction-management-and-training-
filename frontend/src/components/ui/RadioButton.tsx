interface RadioButtonProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  icon?: React.ReactNode;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  value,
  checked,
  onChange,
  label,
  icon,
}) => {
  return (
    <label
      className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-colors ${
        checked
          ? "bg-[#f78f26] text-white"
          : "border-gray-300 hover:border-gray-400"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      {icon && <span className="text-lg">{icon}</span>}
      <span className="text-sm font-medium">{label}</span>
    </label>
  );
};

export default RadioButton;
