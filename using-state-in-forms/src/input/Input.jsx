const Input = ({ id, type, value, handleChange }) => {
    return (
        <>
            <label htmlFor={id}>
            </label>
            <input id={id} type={type || 'text'} value={value} onChange={handleChange} />
        </>
    );
};

export default Input;