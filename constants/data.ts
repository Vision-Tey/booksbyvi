interface Book {
    id: number;
    title: string;
    author: string;
    image: any;
    genre: string;
    description?: string;
}

interface OtherBook {
    id: number;
    title: string;
    image: any;
    progress?: number;
}

interface FavouriteBook {
    id: number;
    title: string;
    image: any;
    progress?: number;
}

interface CompletedBook {
    id: number;
    title: string;
    image: any;
    progress?: number;
}

const books: Book[] = [
    {
        id: 1,
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J. K. Rowling",
        image: require('../assets/potter.jpg'),
        genre: "Fantasy, Adventure, Friendship",
        description: "Harry Potter and the Philosopher’s Stone is the first book in J.K. Rowling’s fantasy series. It follows 11-year-old Harry Potter, who discovers he's a wizard and attends Hogwarts School of Witchcraft and Wizardry. There, he makes friends, learns magic, and uncovers the mystery of the Philosopher’s Stone while facing the dark wizard Voldemort for the first time."
    },
    {
        id: 2,
        title: "The Fault in Our Stars",
        author: "John Green",
        image: require('../assets/fault.jpg'),
        genre: "Romance, Drama, Tragedy",
        description: "The Fault in Our Stars is a novel by John Green that tells the story of Hazel Grace Lancaster, a sixteen-year-old cancer patient, who falls in love with Augustus Waters, a former cancer patient. The novel explores themes of love, loss, and the impact of terminal illness on young lives."
    },
    {
        id: 3,
        title: 'Then She Was Gone',
        author: 'Lisa Jewel',
        image: require('../assets/gone.jpg'),
        genre: "Mystery, Thriller, Suspense",
        description: "Then She Was Gone is a psychological thriller by Lisa Jewell. The story follows the disappearance of a young girl and the subsequent investigation that uncovers dark secrets and hidden truths."
    },
    {
        id: 4,
        title: "A Good Girl's Guide to Murder",
        author: "Holly Jackson",
        image: require('../assets/goodGirl.jpg'),
        genre: "Mystery, Thriller, Suspense",
        description: "A Good Girl's Guide to Murder is a mystery novel by Holly Jackson. The story follows a high school student who investigates a murder case for her senior project, uncovering secrets and lies in her small town."
    }
]

const otherBooks: OtherBook[] = [
    {
        id: 1,
        title: "Deep Work",
        image: require('../assets/deep.png'),
        progress: 50
    },
    {
        id: 2,
        title: "It Ends With Us",
        image: require('../assets/ends.jpg'),
        progress: 40
    },
    {
        id: 3,
        title: "Man's Search for Meaning",
        image: require('../assets/mansearch.jpg'),
        progress: 70
    },
    {
        id: 4,
        title: "1994",
        image: require('../assets/1994.jpg'),
        progress: 45
    },
]

const favouriteBooks: FavouriteBook[] = [
    {
        id: 1,
        title: "The Fault in Our Stars",
        image: require('../assets/fault.jpg'),
        progress: 50
    },
    {
        id: 2,
        title: "Harry Potter and the Sorcerer's Stone",
        image: require('../assets/potter.jpg'),
        progress: 40
    },
    {
        id: 3,
        title: "One of Us Is Lying",
        image: require('../assets/lying.jpg'),
        progress: 70
    },
    {
        id: 4,
        title: "The Girl on the Train",
        image: require('../assets/train.jpg'),
        progress: 45
    },
]

const completedBooks: CompletedBook[] = [
    {
        id: 1,
        title: "Zero to One",
        image: require('../assets/zero.png'),
        progress: 50
    },
    {
        id: 2,
        title: "Harry Potter and the Sorcerer's Stone",
        image: require('../assets/potter.jpg'),
        progress: 40
    },
    {
        id: 3,
        title: "Atomic Habits",
        image: require('../assets/atomic.png'),
        progress: 70
    },
    {
        id: 4,
        title: "Then She Was Gone",
        image: require('../assets/gone.jpg'),
        progress: 45
    },
]



export default { books, otherBooks, favouriteBooks, completedBooks };