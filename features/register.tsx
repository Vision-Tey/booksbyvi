import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import MeetTheMinds from '../components/MeetTheMinds';
import GetStarted from '../components/GetStarted';
import ButtonComponent from '../components/Button';
import TextInputComponent from '../components/common/TextInput';
import ImageBackgroundComponent from '../components/common/ImageBg';
import { FONTS } from '../constants/fonts';


export default function Register() {
        const navigation = useNavigation<NavigationProp<any>>();
    
    return (

        <ImageBackgroundComponent>
            <View style={registerStyles.container}>
                <MeetTheMinds paddingTop={40} />
                <View style={registerStyles.formContainer}>
                    <TextInputComponent placeholder='User name' />
                    <TextInputComponent placeholder='User Gmail Id' />
                    <TextInputComponent placeholder='Password' secureTextEntry={true} />
                    <TextInputComponent placeholder='Confirm Password' secureTextEntry={true} />

                    <TouchableOpacity style={registerStyles.button} onPress={() => navigation.navigate('Login')}>
                        <Text style={registerStyles.buttonText}>GET STARTED</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackgroundComponent>

    )
}

const registerStyles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding:  0,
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