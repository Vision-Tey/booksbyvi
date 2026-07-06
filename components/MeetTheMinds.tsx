import { View, Text, StyleSheet } from 'react-native';
import { FONTS } from '../constants/fonts';

export default function MeetTheMinds({ paddingTop }: any) {
    return (
        <View style={[meetTheMindsStyles.container, { paddingTop }]}>
            <Text style={meetTheMindsStyles.title}>Meet the Minds</Text>
            <Text style={meetTheMindsStyles.title}>Behind the Words</Text>
        </View>
        
    )
}


const meetTheMindsStyles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    title: {
        fontSize: 24,
        color: '#fff',
        fontFamily: FONTS.heading,
    }
})