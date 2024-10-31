import {
    useState,
    useEffect,
    useCallback
} from 'react';

const DEFAULT_VALUE_TRANSFORMER = value => value;

const useValue = (
    item = {},
    onChange,
    valueTransformer = DEFAULT_VALUE_TRANSFORMER
) => {
    const [value, setValue] = useState(item.value);

    useEffect(() => {
        setValue(item.value);
    }, [item.value]);

    const changeValue = useCallback(newValue => setValue(value => {
        const transformedValue = valueTransformer(newValue instanceof Function ? newValue(value) : newValue);
    
        if (onChange && value !== transformedValue) {
            onChange({
                path: item.path,
                type: item.type
            }, transformedValue);
        }

        return transformedValue;
    }), [item.path, item.type, onChange, valueTransformer]);

    return [value, changeValue];
};

export default useValue;