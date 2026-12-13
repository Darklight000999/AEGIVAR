import { useState } from 'react';

export default function PasswordField({ id = 'password', label = 'Password', ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="field-label" htmlFor={id}>
      {label}
      <span className="relative mt-2 block">
        <input id={id} className="field-input pr-16" type={visible ? 'text' : 'password'} autoComplete="current-password" {...props} />
        <button className="password-toggle" type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? 'Hide password' : 'Show password'}>
          {visible ? 'Hide' : 'Show'}
        </button>
      </span>
    </label>
  );
}
