import Papa from 'papaparse';

const BYTES_IN_KB = 1024;
const BYTES_IN_MB = BYTES_IN_KB * 1024;

const readFile = async file => {
    if (!file) {
        throw new Error('File not found');
    }

    return await file.text();
};

const parseCSVData = (
    text = ''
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

    return csv;
};

const parseCSVHeaders = (
    text = ''
) => {
    const csv = parseCSVData(text);

    return csv.data.length > 0 ? csv.data[0] : [];
};

const parseCSV = (
    text = '',
    useHeader = true
) => {
    const csv = parseCSVData(text);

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

const formatSize = (
    size = 0
) => {
    if (size >= BYTES_IN_MB) {
        return (size / BYTES_IN_MB).toFixed(2);
    }

    if (size >= BYTES_IN_KB) {
        return (size / BYTES_IN_KB).toFixed(2);
    }

    return size;
};

const formatSizeUnit = (
    size = 0
) => {
    if (size >= BYTES_IN_MB) {
        return "MB";
    }

    if (size >= BYTES_IN_KB) {
        return "KB";
    }

    return "B"
};

const formatSizeWithUnit = (
    size = 0
) => `${formatSize(size)} ${formatSizeUnit(size)}`;

const utils = {
    readFile,
    parseCSV,
    parseCSVHeaders,
    formatSize,
    formatSizeUnit,
    formatSizeWithUnit
};

export default utils;