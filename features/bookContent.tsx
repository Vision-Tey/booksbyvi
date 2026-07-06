import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Image2BackgroundComponent from '../components/common/ImageBg2';
import TopBar from '../components/common/TopBar';
import { FONTS } from '../constants/fonts';

import books from '../constants/data';
import BookDetailsCard from '../components/BookDetailsCard';

export default function BookContent({ route }: any) {
    const { bookId } = route.params;
    const book = books.books.find(b => b.id === bookId);

    if (!book) {
        return (
            <View style={styles.container}>
                <Text style={styles.notFound}>Book not found</Text>
            </View>
        );
    }

    return (
        <Image2BackgroundComponent>
            <View style={styles.container}>

                <TopBar />

                <BookDetailsCard book={book} includeFavorites={false} />


                <TouchableOpacity style={styles.subContainer}>
                    <Text style={styles.buttonText}>READ Online</Text>
                    <Image source={require('../assets/next.png')} style={{ width: 70, height: 50 }} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.subContainer}>
                    <View>
                        <Text style={styles.buttonText}>READ Offline</Text>
                        <TouchableOpacity><Text style={styles.subText}>Download book</Text></TouchableOpacity>
                    </View>
                    <Image source={require('../assets/next.png')} style={{ width: 70, height: 50 }} />
                </TouchableOpacity>




            </View >
        </Image2BackgroundComponent >
    )
}

const styles = StyleSheet.create({
    container: {
        // justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#D9D9D9',
        paddingHorizontal: 20,
        paddingVertical: 25,
        display: 'flex',
        flexDirection: 'column',
        marginTop: 20,
        opacity: 0.8,
        borderRadius: 40,
    },
    subContainer: {
        backgroundColor: '#D9D9D9',
        paddingHorizontal: 20,
        paddingVertical: 25,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '88%',
        justifyContent: 'space-between',
        marginTop: 20,
        opacity: 0.8,
        borderRadius: 40,
    },
    buttonText: {
        fontSize: 24 as const,
        color: '#5F1414' as const,
        fontFamily: FONTS.bodySemiBold,
    },
    subText: {
        fontSize: 16 as const,
        color: '#5F1414' as const,
        fontFamily: FONTS.bodySemiBold,
    },
    notFound: {
        fontFamily: FONTS.bodySemiBold,
    },
});