import React from 'react';
import './Button.css';

const Button = ({ onClick, text, type = 'button' }) => {
    return (
        <button id='button' type={type} onClick={onClick}>
            {text}
        </button>
    );
};

export default Button;
