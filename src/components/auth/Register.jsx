import React from 'react';
import * as Yup from 'yup';
import AuthForm from './AuthForm';
import FormInput from '../ui/FormInput';
import PasswordInput from '../ui/PasswordInput';
import { useField } from 'formik';
import { FiUser, FiMail, FiPhone, FiLock } from 'react-icons/fi';

const Register = () => {
    const initialValues = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
    };

    const validationSchema = Yup.object({
        firstName: Yup.string()
            .required('First name is required')
            .min(2, 'Must be at least 2 characters'),
        lastName: Yup.string()
            .required('Last name is required'),
        email: Yup.string()
            .email('Invalid email address')
            .required('Email is required'),
        phone: Yup.string()
            .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
        password: Yup.string()
            .required('Password is required')
            .min(8, 'Password must be at least 8 characters'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('password'), null], 'Passwords must match')
            .required('Confirm password is required'),
        agreeTerms: Yup.boolean()
            .oneOf([true], 'You must accept the terms and conditions')
    });

    const handleSubmit = (values, { setSubmitting }) => {
        console.log('Register submitted:', values);
        setTimeout(() => {
            setSubmitting(false);
        }, 1500);
    };

    const AgreeTermsCheckbox = () => {
        const [field, meta] = useField('agreeTerms');
        return (
            <div className="form-check mb-4">
                <input
                    className={`form-check-input ${meta.touched && meta.error ? 'is-invalid' : ''}`}
                    type="checkbox"
                    id="agreeTerms"
                    {...field}
                />
                <label className="form-check-label text-muted" htmlFor="agreeTerms">
                    I agree to the <a href="#!" className="text-decoration-none text-primary">Terms and Conditions</a>
                </label>
                {meta.touched && meta.error && (
                    <div className="invalid-feedback d-block">{meta.error}</div>
                )}
            </div>
        );
    };

    return (
        <AuthForm
            title="Create Account"
            submitText="Sign Up"
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            <div className="row g-3 mb-3">
                <div className="col-md-6">
                    <div className="position-relative">
                        <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                            <FiUser className="text-muted" />
                        </div>
                        <FormInput
                            name="firstName"
                            placeholder="First Name"
                            className="ps-5"
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="position-relative">
                        <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                            <FiUser className="text-muted" />
                        </div>
                        <FormInput
                            name="lastName"
                            placeholder="Last Name"
                            className="ps-5"
                        />
                    </div>
                </div>
            </div>

            <div className="position-relative mb-4">
                <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                    <FiMail className="text-muted" />
                </div>
                <FormInput
                    name="email"
                    placeholder="Email Address"
                    className="ps-5"
                />
            </div>

            <div className="position-relative mb-4">
                <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                    <FiPhone className="text-muted" />
                </div>
                <FormInput
                    name="phone"
                    placeholder="Phone Number"
                    className="ps-5"
                />
            </div>

            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <div className="position-relative">
                        <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                            <FiLock className="text-muted" />
                        </div>
                        <PasswordInput
                            name="password"
                            placeholder="Create password"
                            className="ps-5"
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="position-relative">
                        <div className="position-absolute top-50 start-0 translate-middle-y ms-3">
                            <FiLock className="text-muted" />
                        </div>
                        <PasswordInput
                            name="confirmPassword"
                            placeholder="Confirm password"
                            className="ps-5"
                        />
                    </div>
                </div>
            </div>

            <AgreeTermsCheckbox />
        </AuthForm>
    );
};

export default Register;