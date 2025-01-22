import attributeValueTypeUtils from '../../entity/attribute/utils/valueType';

let attributeChainCounter = 0;

const ID_ATTRIBUTE = {
    id: 'id',
    name: 'PIMS ID',
    type: attributeValueTypeUtils.TYPES.INTEGER.id
};

const DEFAULT_ATTRIBUTES_RESOLVER = () => Promise.resolve([]);
const DEFAULT_DEFAULT_ATTRIBUTE_RESOLVER = (
    availableAttributes = []
) => availableAttributes[0];

const createIndex = () => `attribute-chain-${attributeChainCounter++}`;

const createAvailableAttributes = (
    availableAttributes = []
) => [
    ID_ATTRIBUTE,
    ...availableAttributes
];

const processChain = (
    attributesResolver = DEFAULT_ATTRIBUTES_RESOLVER,
    chain = {},
    attribute = {}
) => {
    if (attribute?.referencedEntityTypeId) {
        return attributesResolver(attribute.referencedEntityTypeId)
            .then(data => {
                const referencedEntityTypeAvailableAttributes = createAvailableAttributes(data);

                chain.chain.push({
                    attributeId: referencedEntityTypeAvailableAttributes[0].id, // Always at least one element
                    availableAttributes: referencedEntityTypeAvailableAttributes
                });

                return chain;
            });
    }

    return Promise.resolve(chain);
};

const createChainsForLoading = length => Array.from({
    length: length
}, () => ({
    id: createIndex(),
    chain: []
}));

const createChain = (
    attributesResolver = DEFAULT_ATTRIBUTES_RESOLVER,
    availableAttributes = [],
    attributeId,
    defaultAttributeResolver = DEFAULT_DEFAULT_ATTRIBUTE_RESOLVER
) => {
    const localAvailableAttributes = createAvailableAttributes(availableAttributes);

    const attribute = localAvailableAttributes.find(attribute => attribute.id === attributeId) || defaultAttributeResolver(localAvailableAttributes);

    return processChain(attributesResolver, {
        id: createIndex(),
        chain: [
            {
                attributeId: attribute?.id || null,
                availableAttributes: localAvailableAttributes
            }
        ]
    }, attribute)
};

const createChains = (
    attributesResolver = DEFAULT_ATTRIBUTES_RESOLVER,
    availableAttributes = [],
    attributeIds,
    defaultAttributeResolver = DEFAULT_DEFAULT_ATTRIBUTE_RESOLVER
) => Promise.all(attributeIds.map(attributeId => createChain(attributesResolver, availableAttributes, attributeId, defaultAttributeResolver)));

const updateChain = (
    attributesResolver = DEFAULT_ATTRIBUTES_RESOLVER,
    chain = {},
    chainItemIndex,
    newAttributeId
) => {
    if (!chain.chain && chainItemIndex >= chain.chain.length) {
        return Promise.reject(new Error('Invalid chain item index'));
    }

    const chainItem = chain.chain[chainItemIndex];

    const newAttribute = (chainItem.availableAttributes || []).find(attribute => attribute.id === newAttributeId);
    if (!newAttribute) {
        return Promise.reject(new Error('Invalid new attribute id'));
    }

    return processChain(attributesResolver, {
        ...chain,
        chain: [
            ...chain.chain.slice(0, chainItemIndex),
            {
                ...chainItem,
                attributeId: newAttribute.id
            }
        ]
    }, newAttribute);
};

const formatChain = chain => {
    if (!chain) {
        return '';
    }

    if (!chain.chain) {
        return chain.id;
    }

    return chain.chain
        .map(chainItem => chainItem.availableAttributes?.find(availableAttribute => availableAttribute.id === chainItem.attributeId)?.name || chainItem.attributeId)
        .join(' > ');
};

const cleanup = chain => {
    if (!chain) {
        return;
    }

    chain.chain?.forEach(chainItem => {
        delete chainItem.attribute;
        delete chainItem.availableAttributes;
    });

    return chain;
};

const search = (
    chain,
    searchText = ''
) => {
    if (!chain) {
        return {};
    }

    const result = {};
    let found = false;

    chain.chain?.forEach((chainItem, index) => {
        const chainItemFound = chainItem.availableAttributes
            ?.find(availableAttribute => availableAttribute.id === chainItem.attributeId)
            ?.name
            ?.toLowerCase()
            ?.includes(searchText);

        result[index] = chainItemFound;
        chainItemFound && (found = true);
    });

    return found ? result : {};
};

const utils = {
    ID_ATTRIBUTE,
    DEFAULT_ATTRIBUTES_RESOLVER,
    createAvailableAttributes,
    createChainsForLoading,
    createChain,
    createChains,
    updateChain,
    formatChain,
    cleanup,
    search
};

export default utils;