import React, { type ReactNode } from "react";
import { Form } from "react-bootstrap";

interface Option {
    value: string | number;
    label: string;
}

interface SelectProps {
    label?: string | ReactNode;
    name?: string;
    required?: boolean;
    value?: string | number;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options?: Option[];
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}

const SingleSelect: React.FC<SelectProps> = ({
    label,
    name,
    value,
    onChange,
    options,
    placeholder = "Select option",
    className = "",
    disabled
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
            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
                className={`form-select py-2 f-12 ${className}`}
            >
                {placeholder && <option value="" disabled selected>{placeholder}</option>}
                {options?.map((opt) => (
                    <option className="text-capitalize" key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </Form.Group>
    );
};

export default SingleSelect;
