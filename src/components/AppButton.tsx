import { TouchableOpacity, ViewStyle } from "react-native";
import { AppText } from "./AppText";

interface Props {
    title: string;
    onPress: ()=> void;
    style?: ViewStyle;
    variant?: 'primary' | 'secondary';
}

export const AppButton =({title, onPress, style, variant = 'primary'}: Props) => {
    return (
        <TouchableOpacity onPress={onPress} style={style}>
            <AppText>{title}</AppText>
        </TouchableOpacity>
    );
}