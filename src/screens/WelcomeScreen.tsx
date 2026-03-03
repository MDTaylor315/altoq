import { ImageBackground, StatusBar, StyleSheet, View } from "react-native";
import RNBootSplash from "react-native-bootsplash";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBackgroundColor } from "../hooks";
import { AppText } from "../components/AppText";
import { TYPOGRAPHY } from "../theme/typography";
import { AppButton } from "../components/AppButton";

const backgroundImage = require('../assets/img/welcome-bg.png');

export const WelcomeScreen = () => {
    useBackgroundColor('#0F3D4C');
    const handleImageLoaded = () => {
        RNBootSplash.hide({ fade: true });
    }

    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="transparent" translucent />
            <ImageBackground
                source={backgroundImage}
                style={styles.background}
                resizeMode="cover"
                onLoad={handleImageLoaded}>

                <View style={[StyleSheet.absoluteFill, styles.centerContainer]}>
                    <AppText style={[TYPOGRAPHY.displayLarge, { textAlign: 'center' }]} >{"Conecta y\nresuelve, AltoQ"}</AppText>
                    <AppText style={[styles.descriptionText, { paddingTop: 10 }]} >{"Encuentra profesionales de servicios listos para ayudarte\ncuando más lo necesitas"}</AppText>

                </View>
                <View style={[styles.bottomContainer, { paddingBottom: insets.bottom + 10 },]}>
                    <AppButton title="Continuar con celular" onPress={() => console.log("hola")} variant='lightWelcome' iconName="phone" />
                    <AppButton title="Continuar con correo" onPress={() => console.log("hola")} variant='darkWelcome' iconName="mail" />

                </View>

            </ImageBackground>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    background: {
        flex: 1,
        justifyContent: 'flex-end'
    },
    centerContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -250
    },
    bottomContainer: {
        minHeight: 210,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        borderTopRightRadius: 60,
        borderTopLeftRadius: 60,
        paddingVertical: 30,
        gap: 16
    },
    descriptionText: {
        fontSize: 8,
        color: '#FFFFFF',
        fontFamily: 'NotoSans-Regular',
        textAlign: 'center',
    }
});