import {COLORS} from './colors';

import { DefaultTheme } from '@react-navigation/native';

export const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        ...COLORS,
            background: COLORS.primary,
            card: COLORS.primary,
            

    },
}