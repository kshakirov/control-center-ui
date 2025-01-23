import Value from './Value';

export default function Cell({
    cell = {}
}) {
    return <Value
        type={cell.type?.name}
        link={cell.link}
    >{cell.value}</Value>;
}