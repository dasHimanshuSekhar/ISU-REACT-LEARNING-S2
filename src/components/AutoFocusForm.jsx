import { useRef, useEffect } from 'react';

function AutoFocusForm() {

  const firstInputRef = useRef(null);

  useEffect(() => {
    firstInputRef.current.focus();
  }, []);

  return (
    <div>
      <h1>Registration Form</h1>

      <div>
        <label>Full Name</label>
        <input
          ref={firstInputRef}
          type="text"
          placeholder="Enter your name"
        />
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
        />
      </div>

      <button>Register</button>
    </div>
  );
}

export default AutoFocusForm;