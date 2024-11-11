import FormControlInput from '../../../../../common/FormControlInput';

export default function IdField({
    loading = false,
    item = {}
}) {
    return <FormControlInput
        id={item.path}
        type="number"
        size="small"
        label="Id"
        loading={loading}
        disabled
        helper={item.error}
        error={!!item.error}
        value={item.value} />
}