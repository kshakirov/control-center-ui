import {
    useMemo
} from 'react';

import Import from './import/Import';
import Export from './export/Export';

import typeUtils from '../../utils/type';
import pipeUtils from '../../utils/pipe';

export default function Attrachments({
    loading = false,
    disabled = false,
    syncOperation = {},
    pipes = [],
    fileValidators = [],
    onChange = () => {},
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const pipe = useMemo(() => {
        if (syncOperation.type !== typeUtils.TYPES.OPERATION.id) {
            return false;
        }
    
        return pipeUtils.getOneById(pipes, syncOperation.pipeId);
    }, [syncOperation, pipes]);

    return <>
        {pipe?.direction === pipeUtils.DIRECTIONS.IMPORT.id && <Import
            loading={loading}
            disabled={disabled}
            syncOperation={syncOperation}
            fileValidators={fileValidators}
            onChange={onChange}
            onUploadFile={onUploadFile}
            onValidateFile={onValidateFile}
            onRefreshFiles={onRefreshFiles}
            onDownloadFile={onDownloadFile}
            onDeleteFile={onDeleteFile} />}
        {pipe?.direction === pipeUtils.DIRECTIONS.EXPORT.id && <Export
            loading={loading}
            disabled={disabled}
            syncOperation={syncOperation}
            onChange={onChange}
            onRefreshFiles={onRefreshFiles}
            onDownloadFile={onDownloadFile}
            onDeleteFile={onDeleteFile} />}
    </>;
}