import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import ImageBackgroundComponent from '../components/common/ImageBg';
import MeetTheMinds from '../components/MeetTheMinds';
import { FONTS } from '../constants/fonts';

type RootStackParamList = {
    Register: undefined;
    Login: undefined;
};

export default function Index() {

    const navigation = useNavigation<NavigationProp<RootStackParamList>>();


    return (

        <ImageBackgroundComponent>
            <View style={indexStyles.container}>
                <MeetTheMinds paddingTop={100} />

                <View style={{ paddingBottom: 120 }}>

                    <TouchableOpacity style={indexStyles.button} onPress={() =>
                        navigation.navigate('Register')}>
                        <Text style={indexStyles.buttonText}>GET STARTED</Text>
                        <Text style={indexStyles.buttonSubText}>Have An Account</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={indexStyles.button} onPress={() =>
                        navigation.navigate('Login')}>
                        <Text style={indexStyles.buttonText}>LOGIN</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackgroundComponent>
    )
}

const indexStyles = StyleSheet.create({
    container: {
        height: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
    
    },
    button: {
        color: '#000000',
        backgroundColor: '#D9D9D9',
        padding: 10,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        width: 250,
    },
    buttonText: {
        color: '#000000',
        fontSize: 16,
        fontFamily: FONTS.bodySemiBold,
    },
    buttonSubText: {
        color: '#000000',
        fontSize: 12,
        fontFamily: FONTS.bodySemiBold,
    }
})

