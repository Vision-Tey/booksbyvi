import { Text, View, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Image3BackgroundComponent from '../components/common/Image3Bg';
import TopBar from '../components/common/TopBar';
import { FONTS } from '../constants/fonts';

export default function Profile() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    function QuickActions({ text, onPress }: { text: string, onPress: () => void }) {
        return (

            <TouchableOpacity style={styles.button} onPress={onPress}>
                <Text style={styles.buttonText}>{text}</Text>
                <Image source={require('../assets/next.png')} style={{ width: 50, height: 40 }} />
            </TouchableOpacity>
        )

    }
    return (
        <Image3BackgroundComponent>
            <View style={styles.container}>
                <TopBar />

                <View style={styles.subContainer}>
                    <View style={styles.user}>
                        <View >
                            <Text style={styles.buttonText}>User Name</Text>
                            <Text style={styles.buttonText}>Prabhanshu</Text>
                        </View>
                        <View style={styles.imageContainer}>
                            <Image source={require('../assets/profile2.png')} style={styles.userImage} />
                        </View>
                    </View>

                    <QuickActions text="Continue Reading" onPress={() => navigation.navigate('ContinueReading')} />
                    <QuickActions text="Reading Completed" onPress={() => navigation.navigate('ReadingCompleted')} />
                    <QuickActions text="Favorite books" onPress={() => navigation.navigate('FavouriteBooks')} />

                    <TouchableOpacity style={styles.resetPasswordButton}>
                        <Text style={styles.buttonText}>Re-set Password</Text>
                        <Image source={require('../assets/next.png')} style={{ width: 50, height: 40 }} />
                    </TouchableOpacity>

                </View>
            </View>
        </Image3BackgroundComponent>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'space-between',
        // alignItems: 'center',
        marginHorizontal: 30,

    },
    subContainer: {
        backgroundColor: '#FFFFFF6E',
        paddingHorizontal: 20,
        paddingVertical: 50,
    },
    user: {
        backgroundColor: '#52222278',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
        borderRadius: 40,
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginBottom: 10,

    },
    resetPasswordButton: {
        backgroundColor: '#52222278',
        paddingHorizontal: 20,
        paddingVertical: 25,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
        marginTop: 50,
        borderRadius: 40,
    },
    button: {
        backgroundColor: '#52222278',
        paddingHorizontal: 20,
        paddingVertical: 10,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
        marginTop: 20,
        borderRadius: 40,
        height: 65,
        marginBottom: 20,
    },
    buttonText: {
        fontSize: 20 as const,
        color: '#000000' as const,
        fontFamily: FONTS.bodySemiBold,
    },
    imageContainer: {
        backgroundColor: '#D9D9D9',
        width: 75,
        height: 75,
        borderRadius: 75,
    },
    userImage: {
        width: '100%',
        height: '100%',
        borderRadius: 75,
    }

})