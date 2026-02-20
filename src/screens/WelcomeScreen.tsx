import { ImageBackground, StatusBar, StyleSheet, View } from "react-native";
import RNBootSplash from "react-native-bootsplash";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBackgroundColor } from "../hooks";
import { AppText } from "../components/AppText";
import { TYPOGRAPHY } from "../theme/typography";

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
                    
                <View style ={[StyleSheet.absoluteFill, styles.centerContainer]}>
                    <AppText style= {[TYPOGRAPHY.displayLarge, {textAlign: 'center'}]} >{"Conecta y\nresuelve, AltoQ"}</AppText>
                    <AppText style= {[styles.descriptionText, {paddingTop: 10}]} >{"Encuentra profesionales de servicios listos para ayudarte\ncuando más lo necesitas"}</AppText>

                </View>
                <View style = {styles.bottomContainer}>
                    <AppText style= {[TYPOGRAPHY.labelSmall, {marginBottom: insets.bottom + 20}]} >{"AltoQ - Conecta y Resuelve"}</AppText>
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
    centerContainer:{
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -250
    },
   bottomContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    opacity: 0.6,
    borderTopRightRadius: 60,
    borderTopLeftRadius: 60,
   }, 
    descriptionText: {
        fontSize: 8,
        color: '#FFFFFF',
        fontFamily: 'NotoSans-Regular',
        textAlign: 'center',
    }
});