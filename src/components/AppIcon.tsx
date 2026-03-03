import Phone from '../assets/icons/phone.svg';
import Mail from '../assets/icons/mail.svg';
import { SvgProps } from 'react-native-svg';


export type IconName = 'mail' | 'phone';

export const IconRegistry: Record<IconName, React.FC<SvgProps>> = {
    mail: Mail,
    phone: Phone,
};

interface AppIconProps extends SvgProps {
    name: IconName;
    size?: number;
    color?: string;
    strokeWidth?: number;
}

export const AppIcon = ({ name, size = 24, color = 'black', strokeWidth = 0.3, ...props }: AppIconProps) => {
    const SVG = IconRegistry[name];

    if (!SVG) return null;

    return <SVG width={size} height={size} stroke={color} strokeWidth={strokeWidth} {...props} />;
}