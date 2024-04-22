import {
    useState,
    useEffect
} from 'react';

import {
    styled
} from '@mui/material/styles';

const Item = styled('div')(({
    minHeight = 0
}) => ({
    boxSizing: 'border-box',
    minHeight: `${minHeight}px`
}));

export default function HeightPreservingItem({
    children,
    ...props
}) {
    const knownSize = props["data-known-size"];
    
    const [size, setSize] = useState(0);

    useEffect(() => {
        setSize(prevSize => knownSize === 0 ? prevSize : knownSize);
    }, [knownSize]);

    return <Item {...props} minHeight={size}>{children}</Item>;
};