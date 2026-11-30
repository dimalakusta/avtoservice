import React, {useState} from 'react';

const InvoiceConductedCheck = ({ status }) => {
    const [checked, setChecked] = useState(status);
  
    return (
        <label className="checkbox-container">
            <input
                type="checkbox"
                checked={checked}
                disabled
            />
            <span className="custom-checkbox"></span>
        </label>
    );
}

export default InvoiceConductedCheck;
