const { useState, useEffect } = wp.element;

import { parseSize } from '../../includes/functions';

const UNITS = ['MB', 'GB'];

// Only MB and GB are offered. Older KB values are shown converted to MB.
const toDisplay = (value) => {
    const parsed = parseSize(value);
    if (parsed && parsed.unit === 'KB') {
        return { number: String(parseFloat((parseFloat(parsed.number) / 1024).toFixed(3))), unit: 'MB' };
    }
    return parsed;
};

/**
 * Number box plus MB/GB dropdown. Emits the stored format, e.g. "50MB",
 * or '' when the number is cleared.
 */
export default function SizeInput({ value, onChange, placeholder = '', label, invalid = false }) {
    const parsed = toDisplay(value);
    const [unit, setUnit] = useState(parsed?.unit || 'MB');
    // Keep what the user typed, even if it isn't a valid size yet.
    const [number, setNumber] = useState(parsed ? parsed.number : String(value ?? ''));

    // Follow outside changes (e.g. Reset) without fighting the user's typing.
    useEffect(() => {
        const next = toDisplay(value);
        if (next) {
            setNumber(next.number);
            setUnit(next.unit);
        } else if (!value) {
            setNumber('');
        }
    }, [value]);

    const emit = (nextNumber, nextUnit) => {
        setNumber(nextNumber);
        setUnit(nextUnit);
        onChange(String(nextNumber).trim() === '' ? '' : `${String(nextNumber).trim()}${nextUnit}`);
    };

    return (
        <div className={`ua-size-input ${invalid ? 'is-invalid' : ''}`}>
            <input
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={number}
                placeholder={placeholder}
                aria-label={label}
                aria-invalid={invalid}
                onChange={(e) => emit(e.target.value, unit)}
            />
            <select
                value={unit}
                aria-label={label ? `${label} – ${wp.i18n.__('unit', 'uploadfic')}` : wp.i18n.__('Unit', 'uploadfic')}
                onChange={(e) => emit(number, e.target.value)}
            >
                {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
        </div>
    );
}
