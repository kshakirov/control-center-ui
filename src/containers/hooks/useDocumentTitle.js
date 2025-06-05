import {
    useEffect,
    useMemo,
    useContext
} from 'react';

import DocumentContext from '../../context/DocumentContext';

const useDocumentTitle = (
    titleOrFn,
    deps = []
) => {
    const documentContext = useContext(DocumentContext);

    const resolvedTitle = useMemo(() => {
        if (typeof titleOrFn === 'function') {
            return titleOrFn();
        }

        return titleOrFn; // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    useEffect(() => {
        documentContext?.setTitle(resolvedTitle);
    }, [documentContext, resolvedTitle]);
};

export default useDocumentTitle;