import {
    useMemo
} from 'react';

const generators = new Map();

const createGenerator = (
    key = 'general'
) => {
    let counter = 0;

    return {
        next: () => `${key}-${counter++}`
    };
};

const useIdGenerator = (
    key = 'general'
) => {
    const generator = useMemo(() => {
        if (generators.has(key)) {
            return generators.get(key);
        }

        const generator = createGenerator(key);
        generators.set(key, generator);

        return generator;
    }, [key]);

    return generator;
};

export default useIdGenerator;