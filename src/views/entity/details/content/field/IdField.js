import FormControlInput from '../../../../common/FormControlInput';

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
        value={item.value} />
}