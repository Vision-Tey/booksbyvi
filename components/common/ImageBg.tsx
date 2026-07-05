import { ImageBackground, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ImageBackgroundComponent({children}: any) {

    return (
            <ImageBackground source={require('../../assets/image1.jpg')} resizeMode="cover" style={styles.imageBackground} >
                {children}
            </ImageBackground>
    )
}

const styles = StyleSheet.create({
    imageBackground: {
        width: '100%',
        height: '100%'
    }
})

