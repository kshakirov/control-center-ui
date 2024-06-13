import Uuid from '../../../common/Uuid';

export default function UuidValue({
    children = ''
}) {
    return <Uuid maxWidth="100px">{children}</Uuid>;
}