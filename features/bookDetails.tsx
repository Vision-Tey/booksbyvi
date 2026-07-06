import { View, Text, Image, StyleSheet } from 'react-native';
import Image2BackgroundComponent from '../components/common/ImageBg2';
import TopBar from '../components/common/TopBar';

import books from '../constants/data';
import BookDetailsCard from '../components/BookDetailsCard';
import { FONTS } from '../constants/fonts';

export default function BookDetails({ route }: any) {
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

                <BookDetailsCard book={book} includeFavorites={true} />


                <Text style={styles.description}>{book.description}</Text>

                <View style={styles.genre}>
                    <Text style={styles.genreText}>Fantasy: ★★★★★</Text>
                    <Text style={styles.genreText}>
                        Adventure: ★★★★☆ </Text>
                    <Text style={styles.genreText}>
                        Friendship: ★★★★★
                    </Text>
                </View>



            </View>
        </Image2BackgroundComponent>
    )
}

const styles = StyleSheet.create({
    container: {
        // justifyContent: 'center',
        alignItems: 'center',
    },
    description: {
        fontSize: 16,
        fontFamily: FONTS.bodySemiBold,
        color: '#5F1414',
        padding: 10,
        textAlign: 'center',
        backgroundColor: '#D9D9D9',
        marginHorizontal: 20,
        marginTop: 20,
        opacity: 0.7,
    },
    genre: {
        padding: 20,
        textAlign: 'center',
        backgroundColor: '#D9D9D9',
        marginHorizontal: 20,
        marginTop: 20,
        opacity: 0.7,
        width: '90%',
    },
    genreText: {
        fontSize: 16,
        color: '#000000',
        fontFamily: FONTS.bodySemiBold,
    },
    notFound: {
        fontFamily: FONTS.bodySemiBold,
    },
});