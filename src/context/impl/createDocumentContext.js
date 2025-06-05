const create = (
    env = {}
) => {
    const titlePrefix = env.name || 'PIMS';

    return {
        setTitle: title => document.title = title ? titlePrefix + ' - ' + title : titlePrefix
    };
};

export default create;