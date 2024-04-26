export default function DefaultValue({
    children = ''
}) {
    return <span>{children?.toString()}</span>;
}