import { TextStyle, TouchableOpacity, View, ViewStyle } from "react-native";
import { AppText } from "./AppText";
import { COLORS } from "../theme/colors";
import { AppIcon, IconName } from "./AppIcon";

type ButtonVariant = 'primary' | 'darkWelcome' | 'lightWelcome';

interface Props {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    style?: ViewStyle;
    iconName?: IconName;
    iconSize?: number
    iconColor?: string;
}

interface IconStyleConfig {
    size: number;
    color: string;
    strokeWidth?: number;
}


export const AppButton = ({ title, onPress, style, variant = 'primary', iconName }: Props) => {
    const buttonStyle = [
        styles.buttonBase,
        containerMap[variant],
        style
    ];

    const iconConfig = iconThemeMap[variant] || {};

    return (
        <TouchableOpacity onPress={onPress} style={buttonStyle} activeOpacity={0.8}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                {iconName && <AppIcon name={iconName} size={iconConfig.size} color={iconConfig.color} strokeWidth={iconConfig.strokeWidth} />}
                <AppText style={textMap[variant]}>{title}</AppText>
            </View>
        </TouchableOpacity>
    );
}

const styles = {
    buttonBase: {
        borderRadius: 50,
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    textStyle: {
        fontSize: 12,
        fontFamily: 'NotoSans-Bold',
        color: 'black'
    },
    lightButtonSvg: {
        color: 'transparent'
    }
}

const containerMap: Record<ButtonVariant, ViewStyle> = {
    primary: {

    },
    lightWelcome: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        width: '75%',

    },
    darkWelcome: {
        backgroundColor: COLORS.primary,
        width: '75%',
    }
}

const textMap: Record<ButtonVariant, TextStyle> = {
    lightWelcome: {
        color: COLORS.primary,
        fontSize: 17,
        fontFamily: 'NotoSans-Regular'
    },
    darkWelcome: {
        color: '#FFFFFF',
        fontSize: 17,
        fontFamily: 'NotoSans-Regular'
    },
    primary: {

    }
}

const iconThemeMap: Record<ButtonVariant, IconStyleConfig> = {
    primary: { size: 17, color: '#FFFFFF' },
    lightWelcome: { size: 17, color: COLORS.primary }, // Azul AltoQ
    darkWelcome: { size: 17, color: '#FFFFFF' },      // Blanco sobre fondo oscuro
};

