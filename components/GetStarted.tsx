import { View, Text, StyleSheet } from 'react-native';
import { FONTS } from '../constants/fonts';

export default function GetStarted({GetStartedProps}: any) {
    return (
        <View>
            <Text style={styles.text}>Get Started page</Text>
            <Text style={styles.text}>{GetStartedProps.subTitle}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        fontFamily: FONTS.bodySemiBold,
    },
})