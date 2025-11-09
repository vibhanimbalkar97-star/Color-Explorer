import React, { useState } from 'react'
import './ColorExplorer.css'
import { colorNameToHex } from './ColorData';


const ColorExplorer = () => {
    const [input, setInput] = useState('');
    const [error, seterror] = useState('');
    const [color, setColor] = useState(null)


    const handleSearch = () => {
        const hex = colorNameToHex(input.trim().toLowerCase());
        if (hex) {
            setColor({ name: input, hex });
            seterror("");
        } else {
            seterror("Sorry I couldn't recognize that color.")
            setColor(null);
        }
    }
    return (
        <div className="container">
            <h1>Color Explorer</h1>
            <div className="input-section">
                <input
                    type="text"
                    data-testid="color-input"
                    placeholder="Type a color name e.g. lavender"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button data-testid="search-button" onClick={handleSearch}>
                    🔍
                </button>
            </div>
            <div className="color-box" data-testid="color-box">
                <div
                    className="preview"
                    role="presentation"
                    data-testid="color-preview"
                    style={{ backgroundColor: color.hex }}
                ></div>
                {color && (
                    <div>
                        <p data-testid="color-name">
                            <strong>Name:{color.name}</strong>
                        </p>
                        <p data-testid="color-hex">
                            <strong>Hex: {color.hex}</strong>
                        </p>
                    </div>
                )}

                {error && (
                    <p className='error'>{error}</p>
                )}
            </div>

        </div>
    )
}

export default ColorExplorer