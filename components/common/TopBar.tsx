import { Text, View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FONTS } from '../../constants/fonts';

export default function TopBar() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    return (
        <View style={topBarStyles.searchContainer}>
            <Text></Text>
           <TouchableOpacity onPress={()=> navigation.navigate('Profile')}><Text style={topBarStyles.dots}>...</Text></TouchableOpacity>
        </View>
    )
}

const topBarStyles = StyleSheet.create({
    searchContainer: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        width: '90%',
        height: 50,
        marginBottom: 20,
        backgroundColor: '#D9D9D9',
        borderRadius: 30,
        paddingHorizontal: 0,
        marginTop: 0
    },
    dots: {
        fontSize: 24,
        fontFamily: FONTS.bodySemiBold,
        color: '#000',
        marginRight: 20,
        marginBottom: 15,
    },
})