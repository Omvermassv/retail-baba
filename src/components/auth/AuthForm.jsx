import React from 'react';
import { Link } from 'react-router-dom';
import { Formik, Form } from 'formik';
import { FaShoppingBag } from 'react-icons/fa';
import { FiTruck, FiShield, FiGift } from 'react-icons/fi';

const AuthForm = ({
                      title,
                      submitText,
                      initialValues,
                      validationSchema,
                      onSubmit,
                      children
                  }) => (
    <div className="auth-container">
        <div className="auth-card">
            {/* Left side with brand info */}
            <div className="auth-left">
                <div>
                    <div className="d-flex align-items-center gap-3 mb-4 justify-content-center">
                        <div className="auth-icon">
                            <FaShoppingBag />
                        </div>
                        <h2 className="text-white mb-0">Retail Baba</h2>
                    </div>

                    <h1 className="text-white display-5 fw-bold mb-4">
                        Welcome to India's Largest Retail Platform
                    </h1>

                    <p className="lead text-white opacity-75 mb-5">
                        Join thousands of sellers and buyers in India's fastest growing retail marketplace
                    </p>

                    <ul className="feature-list">
                        <li>
                            <div className="feature-icon">
                                <FiTruck />
                            </div>
                            <span className="text-white">Fast & Reliable Delivery</span>
                        </li>
                        <li>
                            <div className="feature-icon">
                                <FiShield />
                            </div>
                            <span className="text-white">Secure Payments</span>
                        </li>
                        <li>
                            <div className="feature-icon">
                                <FiGift />
                            </div>
                            <span className="text-white">Exclusive Deals</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Right side with form */}
            <div className="auth-right">
                <div className="d-lg-none text-center mb-4">
                    <div className="auth-logo">
                        <div className="auth-icon mx-auto">
                            <FaShoppingBag />
                        </div>
                        <span className="d-block mt-2">Retail Baba</span>
                    </div>
                </div>

                <div className="text-center mb-4">
                    <h2 className="auth-title">{title}</h2>
                    <p className="auth-subtitle">Enter your details to continue</p>
                </div>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={onSubmit}
                >
                    {({ isSubmitting, isValid, dirty }) => (
                        <Form>
                            {children}

                            <div className="d-grid mb-3">
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg fw-bold"
                                    disabled={!(dirty && isValid) || isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    ) : null}
                                    {submitText}
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>

                <div className="text-center mt-4 pt-2 border-top">
                    <p className="text-muted mb-0">
                        {title === 'Welcome Back'
                            ? <>Don't have an account? <Link to="/register" className="fw-bold text-decoration-none text-primary">Sign Up</Link></>
                            : <>Already have an account? <Link to="/login" className="fw-bold text-decoration-none text-primary">Login</Link></>
                        }
                    </p>
                </div>
            </div>
        </div>
    </div>
);

export default AuthForm;