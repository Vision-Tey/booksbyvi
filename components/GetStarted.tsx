import { View, Text } from 'react-native';

export default function GetStarted({GetStartedProps}: any) {
    return (
        <View>
            <Text>Get Started page</Text>
            <Text>{GetStartedProps.subTitle}</Text>
        </View>
    )
}