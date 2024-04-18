const readFile = async file => {
    if (!file) {
        throw new Error('File not found');
    }

    return await file.text();
};

const CSV_FILE_LINES_SEPARATOR = '\n';
const CSV_FILE_LINE_SEPARATOR = ',';

const parseCSV = (
    text = '',
    useHeader = true
) => {
    const lines = text
        .split(CSV_FILE_LINES_SEPARATOR)
        .map(line => line.trim());

    if (lines.length === 0) {
        return {};
    }

    const headers = lines[0].split(CSV_FILE_LINE_SEPARATOR);
    const values = lines.slice(1).map(line => line.split(CSV_FILE_LINE_SEPARATOR));

    let counter = 0;

    return headers.reduce((result, header, index) => {
        const headerValues = values.map(items => items[index]);
        if (headerValues.length > 0) {
            if (useHeader) {
                result[header] = headerValues;
            } else {
                result[counter++] = [
                    header,
                    ...headerValues
                ];
            }
        }

        return result;
    }, {});
};

const utils = {
    readFile,
    parseCSV
};

export default utils;