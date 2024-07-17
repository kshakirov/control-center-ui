import Point from '../point/Point';

export default function Output({
    loading = false,
    disabled = false,
    output = {},
    onChange = () => {}
}) {
    return <Point
        loading={loading}
        disabled={disabled}
        label="Output"
        value={output}
        onChange={onChange} />;
};