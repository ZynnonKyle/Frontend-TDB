import React from 'react';
import * as Icons from 'lucide-react';
const { Eye, EyeOff } = Icons;

const PasswordInput = ({ value, onChange, showPassword, toggleShow }) => {
  return (
    <div className="password-container">
      <input
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder="Password"
        className="input-field"
        required
      />
      <button
        type="button"
        onClick={toggleShow}
        className="show-password-btn"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
      >
        {showPassword ? <EyeOff /> : <Eye />}
      </button>
    </div>
  );
};

export default PasswordInput;
