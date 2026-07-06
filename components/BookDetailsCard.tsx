import { Text, View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FONTS } from '../constants/fonts';

type RootStackParamList = {
    BookDetails: { bookId: any };
    BookContent: { bookId: any };
};

export default function BookDetailsCard({ book, includeFavorites }: any) {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.navigate('BookContent', { bookId: book.id })}>
                <Image source={book.image} style={styles.image} />
            </TouchableOpacity>
            <View style={styles.textContainer}>
                <Text style={styles.text}>📚 Title: {book.title}</Text>
                <Text style={styles.text}>✍️ Author: {book.author}</Text>
                <Text style={styles.text}>🏷️ Genre: {book.genre}</Text>
                {includeFavorites && (
                    <Text style={styles.text}>Add to Favorite books <Text style={{color: '#000'}}>★</Text></Text>
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: '32%',
        width: '88%',
        backgroundColor: '#D9D9D9',
        marginHorizontal:20,
        marginTop: 10,
    },
    image: {
        width: 120,
        height: 180,
        resizeMode: 'cover' as const,
    },
    textContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 10,
        width: '60%',
    },
    text: {
        fontSize: 16,
        fontFamily: FONTS.bodySemiBold,
        color: '#5F1414',
        paddingVertical: 5,
    },
})
