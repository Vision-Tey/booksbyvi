import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import MeetTheMinds from '../components/MeetTheMinds';
import TextInputComponent from '../components/common/TextInput';
import ImageBackgroundComponent from '../components/common/ImageBg';
import { FONTS } from '../constants/fonts';




export default function Login() {

    const navigation = useNavigation<NavigationProp<any>>();

    return (
        <ImageBackgroundComponent>
            <View style={loginStyles.container}>
                <MeetTheMinds />

                <View style={loginStyles.formContainer}>
                    <TextInputComponent placeholder='User name' />
                    <TextInputComponent placeholder='Password' secureTextEntry={true} />

                    <TouchableOpacity style={loginStyles.button} onPress={() =>
                        navigation.navigate('MainTabs')}>
                        <Text style={loginStyles.buttonText}>LOGIN</Text>
                    </TouchableOpacity>

                </View>


            </View>
        </ImageBackgroundComponent>

    )
}

const loginStyles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: 20,
        marginTop: 20,
        marginBottom: 20,
        backgroundColor: 'transparent'
    },
    formContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
        paddingBottom: 100
    },
    button: {
        color: '#000000',
        backgroundColor: '#D9D9D9',
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        marginTop: 22,
        width: 301,
        height: 68,
        borderRadius: 20,
    },
    buttonText: {
        color: '#000000',
        fontSize: 16,
        fontFamily: FONTS.bodySemiBold,
    },
})