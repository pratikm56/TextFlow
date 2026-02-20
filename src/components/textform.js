import React, { useState } from 'react';

export default function TextForm() {
    const [text, setText] = useState('');

    const handleChange = (e) => {
        setText(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', text);
        setText('');
    };

    const handleUppercase = () => {
        setText(text.toUpperCase());
    };

    return (
        <div className="container my-4">
        <form onSubmit={handleSubmit}>
            <textarea
                className="form-control"
                value={text}
                onChange={handleChange}
                placeholder="Enter text here..."
                rows="6"
            ></textarea>
            <button type="button" className="btn btn-primary mt-2" onClick={handleUppercase}>
                Change to Uppercase
            </button>
             <button type="button" className="btn btn-secondary mt-2 ms-2" onClick={() => setText(text.toLowerCase())}>
            Change to Lowercase
        </button>
        <button type="button" className="btn btn-warning mt-2 ms-2" onClick={() => setText('')}>
            Clear Text
        </button>
        <button type="button" className="btn btn-info mt-2 ms-2" onClick={() => setText(text.replace(/\s+/g, ' ').trim())}>
            Clear Extra Spaces
        </button>
            <div className="alert alert-info mt-3">
                <h5>Preview:</h5>
                <p>{text || 'No text entered yet'}</p>
            </div>
        </form>
        </div>
    );
}