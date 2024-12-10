import attributeChainUtils from '../../../common/utils/attributeChain';
import fileUtils from "../../../common/utils/file";

const attributeChainDefaultAttributeResolver = () => undefined;

const prepareData = async (
    file,
    attributes = [],
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
) => {
    const availableAttributes = attributeChainUtils.createAvailableAttributes(attributes);

    const availableAttributeIdsByName = availableAttributes.reduce((result, attribute) => {
        if (attribute.name) {
            result.set(attribute.name.toLowerCase(), attribute.id);
        }
        
        return result;
    }, new Map());

    const csvHeaders = (await fileUtils
        .readFile(file)
        .then(csvAsText => fileUtils.parseCSVHeaders(csvAsText)));

    const mappings = await Promise.all(csvHeaders.map(async (csvHeader, index) => {
        const attributeId = availableAttributeIdsByName.get(csvHeader.toLowerCase());
        const attributeChain = await attributeChainUtils.createChain(attributeChainAttributesResolver, attributes, attributeId, attributeChainDefaultAttributeResolver);

        return {
            path: `csv-header-${index}`,
            name: csvHeader,
            attributeChain: attributeChain,
            export: attributeId >= 0
        };
    }));

    return {
        requireApproval: true,
        mappings: mappings
    };
};

const prepareRequest = (
    data = {}
) => ({
    ...data,
    mappings: (data.mappings || [])
        .filter(mapping => mapping.export && mapping.attributeChain?.chain?.length > 0 && !!mapping.attributeChain.chain[0].attributeId)
        .map(mapping => {
            const mappingResult = {
                columnName: mapping.name,
                attribute: {
                    id: mapping.attributeChain.chain[0].attributeId
                }
            };

            if (mapping.attributeChain.chain.length > 1) {
                mappingResult.attribute.searchBy = mapping.attributeChain.chain
                    .map(chainItem => chainItem.attributeId)
                    .join('.');
            }

            return mappingResult;
        })
});

const utils = {
    prepareData,
    prepareRequest
};

export default utils;