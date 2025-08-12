import React from 'react';
import { useField } from 'formik';

const FormInput = ({
                       label,
                       name,
                       type = 'text',
                       placeholder,
                       className = ''
                   }) => {
    const [field, meta] = useField(name);

    return (
        <div className={`mb-3 ${className}`}>
            {label && <label htmlFor={name} className="form-label text-muted">{label}</label>}
            <input
                type={type}
                className={`form-control ${meta.touched && meta.error ? 'is-invalid' : ''}`}
                id={name}
                name={name}
                placeholder={placeholder}
                {...field}
            />
            {meta.touched && meta.error && (
                <div className="invalid-feedback">{meta.error}</div>
            )}
        </div>
    );
};

export default FormInput;