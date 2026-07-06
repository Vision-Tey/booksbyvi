import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createNativeBottomTabNavigator } from '@bottom-tabs/react-navigation';
import BootSplash from "react-native-bootsplash";
import { useEffect } from "react";

import Index from './features/index';
import Register from './features/register';
import PopularBooksPage from './features/popularBooks';
import BookDetails from './features/bookDetails';
import Login from './features/login';
import BookContent from './features/bookContent';
import ContinueReading from './features/continueReading';
import FavouriteBooks from './features/favouriteBooks';
import ReadingCompleted from './features/readingCompleted';
import Profile from './features/profile';

const MainTabs = createNativeBottomTabNavigator({
  labeled: false,
  tabBarActiveTintColor: '#3E2F1C',
  tabBarInactiveTintColor: '#8A7E72',
  tabBarStyle: {
    backgroundColor: '#D9D9D9',
  },
  screens: {
    PopularBooks: {
      screen: PopularBooksPage,
      options: {
        tabBarIcon: () => require('./assets/homeIcon-1.png'),
      },
    },
    ContinueReading: {
      screen: ContinueReading,
      options: {
        tabBarIcon: () => require('./assets/bookIcon-1.png'),
      },
    },

    Profile: {
      screen: Profile,
      options: {
        tabBarIcon: () => require('./assets/profileIcon-1.png'),
      },
    },
  },
});

const RootStack = createNativeStackNavigator({
  screens: {
    Index: {
      screen: Index,
      options: {
        headerShown: false,
      },
    },
    Login: {
      screen: Login,
      options: {
        headerShown: false,
      },
    },
    Register: {
      screen: Register,
      options: {
        headerShown: false,
      },
    },
    MainTabs: {
      screen: MainTabs,
      options: {
        headerShown: false,
      },
    },
    BookDetails: {
      screen: BookDetails,
      options: {
        headerShown: false,
      },
    },
    BookContent: {
      screen: BookContent,
      options: {
        headerShown: false,
      },
    },
    ContinueReading: {
      screen: ContinueReading,
      options: {
        headerShown: false,
      },
    },
    FavouriteBooks: {
      screen: FavouriteBooks,
      options: {
        headerShown: false,
      },
    },
    ReadingCompleted: {
      screen: ReadingCompleted,
      options: {
        headerShown: false,
      },
    },
    Profile: {
      screen: Profile,
      options: {
        headerShown: false,
      },
    }
  }
})

const Navigation = createStaticNavigation(RootStack);

function App() {
  useEffect(() => {
    BootSplash.hide({ fade: true });
  }, []);


  return <Navigation
     onReady={() => BootSplash.hide({ fade: true })}
  />;
}


export default App;
