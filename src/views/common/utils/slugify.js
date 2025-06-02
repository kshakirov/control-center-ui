const SEPARATOR = '-';

const slugify = (
    text = ''
) => text
    // lower case
    .toLowerCase()
    // unaccent
    .normalize('NFD') // converts characters to their decomposed form
    .replace(/[\u0300-\u036f]/g, '') // removes the combining diacritical marks (Unicode range for accents)
    // replace unaccepted characters
    .replace(/[^a-z0-9\\-_]+/gi, SEPARATOR)
    // remove dupplication -_
    // .replace(/[-_]+/g, SEPARATOR)
    // trim both -_;
    .replace(/^[-_]+|[-_]+$/g, ''); 

const utils = {
    SEPARATOR,
    slugify
};

export default utils;