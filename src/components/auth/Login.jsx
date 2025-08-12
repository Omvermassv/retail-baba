import React from 'react';
import * as Yup from 'yup';
import AuthForm from './AuthForm';
import FormInput from '../ui/FormInput';
import PasswordInput from '../ui/PasswordInput';
import { useField } from 'formik';
import { FiMail, FiLock } from 'react-icons/fi';

const Login = () => {
    const initialValues = {
        email: '',
        password: '',
        rememberMe: false
    };

    const validationSchema = Yup.object({
        email: Yup.string()
            .email('Invalid email address')
            .required('Email is required'),
        password: Yup.string()
            .required('Password is required')
    });

    const handleSubmit = (values, { setSubmitting }) => {
        console.log('Login submitted:', values);
        setTimeout(() => {
            setSubmitting(false);
        }, 1000);
    };

    const RememberMeCheckbox = () => {
        const [field] = useField('rememberMe');
        return (
            <div className="form-check">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="rememberMe"
                    {...field}
                />
                <label className="form-check-label text-muted" htmlFor="rememberMe">
                    Remember me
                </label>
            </div>
        );
    };

    return (
        <AuthForm
            title="Welcome Back"
            submitText="Sign In"
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            <div className="mb-4 position-relative">
                <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                    <FiMail className="text-muted" />
                </div>
                <FormInput
                    name="email"
                    placeholder="name@example.com"
                    className="ps-5"
                />
            </div>

            <div className="mb-4 position-relative">
                <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                    <FiLock className="text-muted" />
                </div>
                <PasswordInput
                    name="password"
                    placeholder="Enter your password"
                    className="ps-5"
                />
            </div>

            <div className="d-flex justify-content-between mb-4">
                <RememberMeCheckbox />
                <a href="#!" className="text-decoration-none text-primary fw-medium">Forgot password?</a>
            </div>
        </AuthForm>
    );
};

export default Login;