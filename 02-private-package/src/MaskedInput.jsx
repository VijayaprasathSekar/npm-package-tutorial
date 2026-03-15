import React, { useState } from 'react';

/**
 * MaskedInput - A React input that masks sensitive data (e.g., credit card, SSN)
 * @param {Object} props
 * @param {string} [props.placeholder='Enter value'] - Placeholder text
 * @param {number} [props.visibleChars=4] - Number of characters to show at the end
 * @param {string} [props.maskChar='*'] - Character used for masking
 * @param {Function} [props.onChange] - Callback with raw value
 */
export function MaskedInput({
  placeholder = 'Enter value',
  visibleChars = 4,
  maskChar = '*',
  onChange,
  ...rest
}) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  const maskValue = (val) => {
    if (!val || val.length <= visibleChars) return val;
    return maskChar.repeat(val.length - visibleChars) + val.slice(-visibleChars);
  };

  const displayValue = focused ? value : maskValue(value);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange?.(newValue);
  };

  const styles = {
    input: {
      padding: '0.5rem 0.75rem',
      borderRadius: '6px',
      border: '1px solid #e2e8f0',
      fontFamily: 'monospace',
      fontSize: '1rem',
      minWidth: '200px',
    },
  };

  return (
    <input
      type="text"
      value={displayValue}
      onChange={handleChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      placeholder={placeholder}
      style={styles.input}
      data-testid="masked-input"
      {...rest}
    />
  );
}

export default MaskedInput;
