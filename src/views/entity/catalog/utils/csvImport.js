import fileUtils from "../../../common/utils/file";

const prepareData = async (
    file,
    attributes = []
) => {
    const csvHeaders = await fileUtils
        .readFile(file)
        .then(csvAsText => fileUtils.parseCSVHeaders(csvAsText))

    const availableAttributes = [{
        id: 'id',
        name: 'Id'
    }].concat(attributes.map(attribute => ({
        id: attribute.id,
        name: attribute.name
    })))

    const availableAttributeIdsByName = availableAttributes.reduce((result, attribute) => {
        if (attribute.name) {
            result.set(attribute.name.toLowerCase(), attribute.id);
        }
        
        return result;
    }, new Map());

    return {
        attributes: availableAttributes,
        mappings: csvHeaders.map((csvHeader, index) => {
            const attributeId = availableAttributeIdsByName.get(csvHeader.toLowerCase());

            return {
                path: `csv-header-${index}`,
                name: csvHeader,
                attributeId: attributeId || null,
                export: !!attributeId
            };
        })
    };
};

const prepareRequest = (
    mappings = []
) => mappings
    .filter(mapping => mapping.export)
    .map(mapping => ({
        path: mapping.path,
        output: mapping.output
    }));

const utils = {
    prepareData,
    prepareRequest
};

export default utils;