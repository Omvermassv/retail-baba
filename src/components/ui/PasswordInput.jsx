import React, { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useField } from 'formik';

const PasswordInput = ({ name, label, placeholder }) => {
    const [field, meta] = useField(name);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="mb-3">
            {label && <label htmlFor={name} className="form-label text-muted">{label}</label>}
            <div className="input-group">
                <input
                    type={showPassword ? "text" : "password"}
                    className={`form-control ${meta.touched && meta.error ? 'is-invalid' : ''}`}
                    id={name}
                    name={name}
                    placeholder={placeholder}
                    {...field}
                />
                <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
                {meta.touched && meta.error && (
                    <div className="invalid-feedback">{meta.error}</div>
                )}
            </div>
        </div>
    );
};

export default PasswordInput;