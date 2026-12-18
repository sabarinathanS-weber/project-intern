import { useState, type FormEvent } from 'react';

interface FormValues {
  fullName: string;
  email: string;
  password: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
}

interface TouchedFields {
  fullName: boolean;
  email: boolean;
  password: boolean;
}

// Validation logic kept in a pure function so it runs cleanly on every render/change
function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = 'Full name must be at least 3 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g., name@example.com).';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!/\d/.test(values.password)) {
    errors.password = 'Password must include at least one number.';
  }

  return errors;
}

export default function App() {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    password: '',
  });

  const [touched, setTouched] = useState<TouchedFields>({
    fullName: false,
    email: false,
    password: false,
  });

  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const errors = validateForm(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
    setSubmittedData(null);
  }

  function handleBlur(field: keyof FormValues) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;

    setSubmittedData({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
    });

    setValues({ fullName: '', email: '', password: '' });
    setTouched({ fullName: false, email: false, password: false });
  }

  return (
    <div
      style={{
        maxWidth: '460px',
        margin: '3rem auto',
        padding: '1.5rem',
        fontFamily: 'sans-serif',
        border: '1px solid #d1d5db',
        borderRadius: '10px',
        backgroundColor: '#ffffff',
      }}
    >
      <header style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Account Registration</h1>
        <p style={{ margin: '0.4rem 0 0', color: '#4b5563', fontSize: '0.95rem' }}>
          Level 2 React drill: controlled inputs with live inline validation.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '1.1rem' }}>
        {/* Full Name */}
        <div style={{ display: 'grid', gap: '0.35rem' }}>
          <label htmlFor="fullName" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            placeholder="Sabarinathan S"
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: `1px solid ${touched.fullName && errors.fullName ? '#dc2626' : '#9ca3af'}`,
              fontSize: '0.95rem',
            }}
          />
          {touched.fullName && errors.fullName && (
            <span style={{ color: '#dc2626', fontSize: '0.82rem' }}>{errors.fullName}</span>
          )}
        </div>

        {/* Email */}
        <div style={{ display: 'grid', gap: '0.35rem' }}>
          <label htmlFor="email" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="name@example.com"
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: `1px solid ${touched.email && errors.email ? '#dc2626' : '#9ca3af'}`,
              fontSize: '0.95rem',
            }}
          />
          {touched.email && errors.email && (
            <span style={{ color: '#dc2626', fontSize: '0.82rem' }}>{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div style={{ display: 'grid', gap: '0.35rem' }}>
          <label htmlFor="password" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            Password
          </label>
          <input
            id="password"
            type="password"
            value={values.password}
            onChange={(e) => handleChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="At least 8 characters and 1 number"
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: `1px solid ${touched.password && errors.password ? '#dc2626' : '#9ca3af'}`,
              fontSize: '0.95rem',
            }}
          />
          {touched.password && errors.password && (
            <span style={{ color: '#dc2626', fontSize: '0.82rem' }}>{errors.password}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          style={{
            marginTop: '0.5rem',
            padding: '0.7rem 1rem',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: isValid ? '#2563eb' : '#9ca3af',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '0.95rem',
            cursor: isValid ? 'pointer' : 'not-allowed',
          }}
        >
          Register
        </button>
      </form>

      {submittedData && (
        <div
          style={{
            marginTop: '1.25rem',
            padding: '0.85rem',
            borderRadius: '6px',
            backgroundColor: '#ecfdf5',
            border: '1px solid #10b981',
            color: '#065f46',
            fontSize: '0.9rem',
          }}
        >
          <strong>Submitted!</strong> Registered {submittedData.fullName} ({submittedData.email}).
        </div>
      )}
    </div>
  );
}
