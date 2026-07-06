import { View, Text, FlatList, StyleSheet } from 'react-native';


import Image2BackgroundComponent from '../components/common/ImageBg2';
import BooksCard from '../components/BooksCard';
import TopBar from '../components/common/TopBar';
import { FONTS } from '../constants/fonts';

import  books  from '../constants/data';

export default function PopularBooksPage() {


    return (
        <Image2BackgroundComponent>
            <View style={popularBooksStyles.container} >
                
                <TopBar />

                <Text style={popularBooksStyles.text}>Popular books</Text>

                <FlatList
                    data={books.books}
                    keyExtractor={(item: any) => item.id.toString()}
                    renderItem={({ item }) => <BooksCard book={item} />}
                />

            </View>
        </Image2BackgroundComponent>
    )

}

const popularBooksStyles = StyleSheet.create({
    container: {
        backgroundColor: 'transparent',
        display: 'flex' as const,
        flexDirection: 'column' as const,
        marginTop: 20,
        paddingHorizontal: 5,
        alignItems: 'center' as const,
    },
    searchContainer: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        width: '90%',
        height: 50,
        marginBottom: 20,
        backgroundColor: '#D9D9D9',
        borderRadius: 20,
        paddingHorizontal: 0,
        marginTop: 0
    },
    text: {
        fontSize: 20,
        fontFamily: FONTS.subHeading,
        marginBottom: 10,
        color: '#fff',
        marginLeft: 30,
        alignSelf: 'flex-start' as const,
        marginTop: 20,
    },
    dots: {
        fontSize: 24,
        color: '#000',
        marginRight: 20,
        marginBottom: 15,
    },
    textInput: {
        flex: 1,
        height: 40,
        paddingHorizontal: 10,
        color: '#000',
    }
})