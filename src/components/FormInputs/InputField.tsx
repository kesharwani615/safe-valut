import type { ReactNode } from "react";
import { Form } from "react-bootstrap";

interface InputFieldProps {
  label?: string | ReactNode;
  type?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onInput?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: any) => void;
  icon?: ReactNode;
  rightElement?: ReactNode;
  disabled?: boolean
  max?: string
  min?: string
  numberOnly?: boolean
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  id,
  name,
  placeholder,
  value,
  onChange,
  onInput,
  icon,
  rightElement,
  disabled,
  max,
  min,
  onKeyDown,
  numberOnly
}) => {
  return (
    <Form.Group>
      {label && (
        <Form.Label
          htmlFor={name}
        >
          {label}
        </Form.Label>
      )}
      <div className="position-relative">
        <input
          type={type}
          id={id}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            if (e.target.value == ' ') {
              e.target.value = ''
            } else {
              if (onChange) {
                onChange(e)
              }
            }
          }}
          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
            if (numberOnly) {
              const cleaned = e.target.value.replace(/\D/g, "").slice(0, 25);
              e.target.value = cleaned;
              if (onInput) {
                onInput(e);
              }
            }
          }}
          disabled={disabled}
          onKeyDown={onKeyDown}
          max={max}
          min={min}
          // readOnly
          className={`form-control py-2 ${icon ? 'pr-12' : ''} `}
        />
        {icon && (
          <span className="posiiton-absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400">
            {icon}
          </span>
        )}
        {rightElement}
      </div>
    </Form.Group>
  );
};

export default InputField;
