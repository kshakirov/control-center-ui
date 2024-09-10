import {
    useState,
    useEffect,
    useCallback
} from "react";

export default function DeferredControl({
    timeout = 200,
    value,
    onChange = () => {},
    children = () => {}
}) {
    const [localValue, setLocalValue] = useState(value);
    const [changeTimeout, setChangeTimeout] = useState(undefined);

    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    useEffect(() => () => clearTimeout(changeTimeout), [changeTimeout]);

    const change = useCallback(newValue => {
        setLocalValue(newValue);

        setChangeTimeout(changeTimeout => {
            if (changeTimeout) {
                clearInterval(changeTimeout);
            }

            return setTimeout(() => onChange && onChange(newValue), timeout);
        });
    }, [onChange, timeout]);

    return children(localValue, change);
}
