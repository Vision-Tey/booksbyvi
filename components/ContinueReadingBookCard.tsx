import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FONTS } from '../constants/fonts';

export default function ContinueReadingBookCard({ book, showProgress }: any) {
    return (
        <View style={styles.container}>
            <Image source={book.image} style={styles.image} />
            <Text style={styles.title} >{book.title}</Text>
            {showProgress && book.progress && (
                 <View style={styles.progressBar}>
                <View
                    style={[
                        styles.progress,
                        { width: `${book.progress}%` },
                    ]}
                />
            </View>
            )}
           
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#D9D9D9',
        opacity: 0.8,
        display: 'flex',
        flexDirection: 'column' as const,
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 10,
        paddingRight: 10,
        paddingVertical: 10,
        width: 150,
        height: 250,
    },
    image: {
        width: 100,
        height: 150,
    },
    title: {
        fontSize: 16,
        fontFamily: FONTS.bodySemiBold,
        margin: 10,
    },
    progressBar: {
        height: 10,
        backgroundColor: '#D9D9D9',
        borderColor: 'white',
        borderWidth: 1,
        opacity: 0.8,
        marginTop: 10,
        width: '100%',
    },
    progress: {
        height: '100%',
        backgroundColor: 'black',
    },
});