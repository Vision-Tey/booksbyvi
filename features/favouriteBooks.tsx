import { Text, View, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';
import ImageBackgroundComponent from '../components/common/ImageBg';
import TopBar from '../components/common/TopBar';

import ContinueReadingBookCard from '../components/ContinueReadingBookCard';

import books from '../constants/data';
import Image2BackgroundComponent from '../components/common/ImageBg2';
import { FONTS } from '../constants/fonts';

export default function FavouriteBooks() {
    return (
        <Image2BackgroundComponent>
            <View style={{ marginLeft: 0, justifyContent: 'center' }}>
                <View style={{ marginTop: 10, marginBottom: 20, marginLeft: 30 }}>
                    <TopBar />
                </View>


                <Text style={styles.title}>Favourite Books</Text>
                <FlatList
                    data={books.favouriteBooks}
                    renderItem={({ item }) => (
                        <View style={styles.cardContainer}>
                            <ContinueReadingBookCard book={item} showProgress={false} />
                        </View>
                    )}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.list}
                />
            </View>
        </Image2BackgroundComponent>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'space-between',
        // alignItems: 'center',
        marginHorizontal: 20,
    },
    cardContainer: {
        display: 'flex',
        justifyContent: 'space-between',

    },
    title: {
        fontSize: 24,
        fontFamily: FONTS.bodySemiBold,
        marginBottom: 20,
        color: '#D9D9D9',
        alignSelf: 'flex-start',
        marginLeft: 35,
    },
    list: {
        paddingBottom: 20,
    },

    row: {
        justifyContent: 'space-around',
        marginBottom: 16,
        paddingHorizontal: 10,
        marginHorizontal: 10,
    },
})