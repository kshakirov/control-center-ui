import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom";

export default function PimsBreadcrumbs({
    breadcrumbs
}) {
    if (breadcrumbs) {
        return (
            <Breadcrumbs aria-label="breadcrumb" sx={{
                "& ol": {
                    justifyContent: "center",
                    margin: "auto"
                }
            }}>
                {breadcrumbs.length === 1 && <Link
                    underline="hover"
                    key={breadcrumbs[0]}
                    color="inherit"
                    to={"/" + breadcrumbs[0].toLowerCase()}>{breadcrumbs[0]}</Link>}
                {breadcrumbs.length === 2 && <Link
                    key={breadcrumbs[0]}
                    color="inherit"
                    to={"/" + breadcrumbs[0].toLowerCase()}>{breadcrumbs[0]} / {breadcrumbs[1]}</Link>}
            </Breadcrumbs>
        );
    }
};
