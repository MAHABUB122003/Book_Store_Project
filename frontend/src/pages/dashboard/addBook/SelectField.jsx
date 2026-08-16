import React from 'react';

const SelectField = ({ label, name, options, register }) => {
    return (
        <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
            <select
                {...register(name, { required: true })}
                className="input-field cursor-pointer"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectField;
