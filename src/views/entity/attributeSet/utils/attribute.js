import axios from 'axios';

import attributeValueTypeUtils from '../../attribute/utils/valueType';

let attributeCounter = 0;

const createIndex = () => `attribute-${attributeCounter++}`;

const createAvailableAttributes = (
    availableAttributes = []
) => [
    {
        id: 'id',
        name: 'PIMS ID',
        type: attributeValueTypeUtils.TYPES.INTEGER.id
    },
    ...availableAttributes
];

const processChain = (
    chain = {},
    attribute = {}
) => {
    if (attribute.referencedEntityTypeId) {
        return axios.get(`/attributes/entity-type/${attribute.referencedEntityTypeId}`)
            .then(res => {
                const referencedEntityTypeAvailableAttributes = createAvailableAttributes(res.data);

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
    availableAttributes = [],
    attributeId
) => {
    const localAvailableAttributes = createAvailableAttributes(availableAttributes);

    const attribute = localAvailableAttributes.find(attribute => attribute.id === attributeId);
    if (!attribute) {
        return Promise.reject(new Error('Invalid attribute id'));
    }

    return processChain({
        id: createIndex(),
        chain: [
            {
                attributeId: attribute.id,
                availableAttributes: localAvailableAttributes
            }
        ]
    }, attribute)
};

const createChains = (
    availableAttributes = [],
    attributeIds
) => Promise.all(attributeIds.map(attributeId => createChain(availableAttributes, attributeId)));

const updateChain = (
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

    return processChain({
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

const utils = {
    createIndex,
    createAvailableAttributes,
    createChainsForLoading,
    createChain,
    createChains,
    updateChain
};

export default utils;