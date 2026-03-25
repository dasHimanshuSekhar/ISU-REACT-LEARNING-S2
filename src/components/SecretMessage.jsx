import { useState } from 'react';

function SecretMessage() {

  const [isChecked, setIsChecked] = useState(false);

  const handleCheckbox = (e) => {
    setIsChecked(e.target.checked);
  };

  return (
    <div>
      <h1>Secret Message</h1>

      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckbox}
        />
        Show Secret
      </label>

      {isChecked && (
        <p>🔐 The secret password is <strong>(Truth ? Material World is Dhukalayam Asasvatam... 🤧 : ignorance)</strong></p>
      )}
    </div>
  );
}

export default SecretMessage;