import Papa from 'papaparse';

const readFile = async file => {
    if (!file) {
        throw new Error('File not found');
    }

    return await file.text();
};

const parseCSV = (
    text = '',
    useHeader = true
) => {
    const csv = Papa.parse(text, {
        delimiter: ',',
        skipEmptyLines: 'greedy'
    });

    if (csv.errors.length > 0) {
        console.warn(`Found ${csv.errors.length} error(s) during CSV parsing`);
        csv.errors.forEach(({
            code,
            message
        }) => console.warn(`[${code}]: ${message}`));
    }

    if (csv.data.length === 0) {
        return {};
    }

    const headers = csv.data[0];
    const values = csv.data.slice(1);

    let counter = 0;

    return headers.reduce((result, header, index) => {
        const headerValues = values.map(items => items[index]);
        if (useHeader) {
            result[header] = headerValues;
        } else {
            result[counter++] = [
                header,
                ...headerValues
            ];
        }

        return result;
    }, {});
};

const utils = {
    readFile,
    parseCSV
};

export default utils;