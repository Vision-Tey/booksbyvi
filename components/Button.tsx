import { Button, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { ButtonProps } from '../types/ButtonProps';
import { FONTS } from '../constants/fonts';

export default function ButtonComponent({ButtonProps}: any) {
    return (
        <TouchableOpacity onPress={ButtonProps.onPress} style={buttonStyles.title}>
                    <Text style={buttonStyles.text}>{ButtonProps.title}</Text>
        </TouchableOpacity>
    )
}

const buttonStyles = StyleSheet.create({
    title: {
        color: '#000000',
        backgroundColor: '#D9D9D9',
        padding: 10,
        borderRadius: 5
    },
    text: {
        fontFamily: FONTS.bodySemiBold,
    }

})

