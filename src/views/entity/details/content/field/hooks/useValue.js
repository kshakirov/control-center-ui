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

    const changeValue = useCallback(newValue => {
        const transformedValue = valueTransformer(newValue);
        
        setValue(transformedValue);
        onChange && onChange(item.path, transformedValue);
    }, [item.path, onChange, valueTransformer]);

    return [value, changeValue];
};

export default useValue;