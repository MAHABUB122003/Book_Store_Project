import React from 'react';

const InputField = ({ label, name, type = 'text', register, placeholder, required = true }) => {
    return (
        <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
            {type === 'textarea' ? (
                <textarea
                    {...register(name, required ? { required: true } : {})}
                    rows="3"
                    className="input-field"
                    placeholder={placeholder}
                />
            ) : (
                <input
                    type={type}
                    {...register(name, required ? { required: true } : {})}
                    className="input-field"
                    placeholder={placeholder}
                />
            )}
        </div>
    );
};

export default InputField;
