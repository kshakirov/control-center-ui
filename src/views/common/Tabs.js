import Tabs, {
    tabsClasses
} from '@mui/material/Tabs';

const defaultOnChange = () => { };

const sx = {
    [`& .${tabsClasses.scrollButtons}`]: {
        '&.Mui-disabled': {
            opacity: 0.3
        }
    }
};

export default function CustomTabs({
    children,
    value,
    onChange = defaultOnChange
}) {
    return <Tabs
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        value={value}
        onChange={onChange}
        sx={sx}>{children}</Tabs>
}
