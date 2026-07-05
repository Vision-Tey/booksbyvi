import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    BookDetails: { bookId: any };
};

export default function BooksCard({ book }: any) {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <View style={bookCardStyles.container} >


            <TouchableOpacity
                onPress={() => navigation.navigate('BookDetails', { bookId: book.id })}
            >
                <View style={bookCardStyles.textContainer} >
                    <Text style={bookCardStyles.text}>{book.title}</Text>
                    <Text style={bookCardStyles.text}>Book by {book.author}</Text>
                </View>
            </TouchableOpacity>
            <Image source={book.image} style={bookCardStyles.image} />
        </View>
    )
}

const bookCardStyles = {
    container: {
        display: 'flex' as const,
        flexDirection: 'row' as const,
        justifyContent: 'space-around' as const,
        alignItems: 'center' as const,
        padding: 10,
        backgroundColor: '#D9D9D9',
        opacity: 0.8,
        borderRadius: 40,
        marginBottom: 10,
        paddingLeft: 20,
        width: 350,
        height: 150,
    },
    textContainer: {
        display: 'flex' as const,
        flexDirection: 'column' as const,
        justifyContent: 'space-around' as const,
        color: '#000000' as const,
        width: '80%' as const,

    },
    text: {
        fontSize: 16 as const,
        fontWeight: 'bold' as const,
        color: '#000000' as const,
        marginBottom: 20 as const,

    },
    image: {
        width: 50 as const,
        height: '100%' as const,
        marginRight: 10 as const,
    }
}