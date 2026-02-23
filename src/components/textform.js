import { useState } from 'react';

export default function TextForm(props) {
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
        props.showAlert('Converted to Uppercase', 'success');
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(text);
        props.showAlert('Text Copied to Clipboard', 'success');
    };
    
    const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    const charCount = text.length;

    return (
        <div className="container my-4">
        <form onSubmit={handleSubmit}>
            <h1 className={`mb-3 text-${props.mode === 'dark' ? 'white' : 'dark'}`}>
                <i className="fas fa-edit me-2">Enter your text below:</i>
            </h1>
            <textarea
                className="form-control"
                value={text}
                onChange={handleChange}
                rows="6"
                style={props.mode === 'dark' ? { backgroundColor: '#042743', color: 'white', border: '3px solid #000205', borderRadius: '15px' } : { backgroundColor: 'lightgrey', color: 'black', border: '3px solid #000000', borderRadius: '15px' }}
            ></textarea>
            <button type="button" className="btn btn-primary mt-2" onClick={handleUppercase}>
                Change to Uppercase
            </button>
             <button type="button" className="btn btn-secondary mt-2 ms-2" onClick={() => {setText(text.toLowerCase()); props.showAlert('Converted to Lowercase', 'success');}}>
            Change to Lowercase
        </button>
        <button type="button" className="btn btn-warning mt-2 ms-2" onClick={() => {setText(''); props.showAlert('Text Cleared', 'success');}}>
            Clear Text
        </button>
        <button type="button" className="btn btn-info mt-2 ms-2" onClick={() => {setText(text.replace(/\s+/g, ' ').trim()); props.showAlert('Extra Spaces Removed', 'success');}}>
            Clear Extra Spaces
        </button>
        <button type="button" className="btn btn-success mt-2 ms-2" onClick={() => {copyToClipboard(); props.showAlert('Text Copied to Clipboard', 'success');}}>
            Copy to Clipboard
        </button>
            <div className={`alert alert-${props.mode === 'dark' ? 'info' : 'info'} mt-3`} style={{borderRadius:'15px'}}>
                <h5>Preview:</h5>
                <p>{text || 'Enter Text to Preview'}</p>
                <p><strong>Character Count:</strong> {charCount}</p>
                <p><strong>Word Count:</strong> {wordCount}</p>
            </div>
        </form>
        </div>
    );
}