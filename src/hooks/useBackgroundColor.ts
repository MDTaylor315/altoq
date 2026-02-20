import { useEffect } from 'react';
import { NativeModules } from 'react-native';

const { BackgroundColorModule } = NativeModules;

/**
 * Hook para cambiar el color de fondo de la app
 * @param colorHex - Color en formato hex (ej: '#0F3D4C') o undefined para volver al color primario
 */
export const useBackgroundColor = (colorHex?: string) => {
    useEffect(() => {
        if (colorHex) {
            BackgroundColorModule.setBackgroundColor(colorHex);
        } else {
            BackgroundColorModule.resetBackgroundColor();
        }

        return () => {
            // Al desmontar el componente, restaurar el color primario
            BackgroundColorModule.resetBackgroundColor();
        };
    }, [colorHex]);
};
