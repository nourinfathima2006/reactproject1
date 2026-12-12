import React from 'react';

function Dropdown({ label, options, name, price }) {
    

    return (
        <>
            <label>{label}:</label>

            <select id="dept">
                {options.map((item, index) => (
                    <option key={index} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <p>{name} - {price}</p>
        </>
    );
}

export default Dropdown;