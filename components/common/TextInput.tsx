import { View, TextInput, StyleSheet } from 'react-native';

interface TextInputComponentProps {
    placeholder: string;
    secureTextEntry?: boolean;
}

export default function TextInputComponent({ placeholder, secureTextEntry }: TextInputComponentProps) {
    return (
        <TextInput style={textInputStyles.input} placeholderTextColor="#888888" placeholder={placeholder} secureTextEntry={secureTextEntry} />
    )
}

const textInputStyles = StyleSheet.create({
    input: {
        height: 60,
        width: 301,
        borderColor: 'gray',
        backgroundColor: '#D9D9D9',
        borderRadius: 20,
        borderWidth: 1,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 16,
        paddingBottom: 16,
        marginHorizontal: 16,
        marginBottom: 18,

    }

})