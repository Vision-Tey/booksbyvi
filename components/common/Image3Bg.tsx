import { ImageBackground, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Image3BackgroundComponent({ children }: any) {

    return (
        <View>
            <ImageBackground source={require('../../assets/image3.png')} resizeMode="cover" style={styles.imageBackground}>
                {children}
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    imageBackground: {
        width: '100%',
        height: '100%',
    }
})

