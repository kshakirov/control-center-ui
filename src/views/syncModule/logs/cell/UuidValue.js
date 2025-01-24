import Uuid from '../../../common/Uuid';

export default function UuidValue({
    children = ''
}) {
    return <Uuid maxWidth="150px">{children}</Uuid>;
}