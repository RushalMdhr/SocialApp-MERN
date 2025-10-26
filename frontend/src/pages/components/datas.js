export const userData = [
    {
        id: "001200",
        username: "ram",
        email: "ram@gmail.com",
        status: "online",
        password : "abcde",
    },
    {
        id: "001201",
        username: "shyam",
        email: "shyam@gmail.com",
        status: "offline",
        password : "abcde",
    },
    {
        id: "001202",
        username: "hari",
        email: "hari@gmail.com",
        status: "away",
        password : "abcde",
    },
    {
        id: "001203",
        username: "sita",
        email: "sita@gmail.com",
        status: "online",
        password : "abcde",
    },
    {
        id: "001204",
        username: "geeta",
        email: "geeta@gmail.com",
        status: "offline",
        password : "abcde",
    },
    {
        id: "001205",
        username: "mohan",
        email: "mohan@gmail.com",
        status: "online",
        password : "abcde",
    },
    {
        id: "001206",
        username: "radha",
        email: "radha@gmail.com",
        status: "offline",
        password : "abcde",
    },
    {
        id: "001207",
        username: "krishna",
        email: "krishna@gmail.com",
        status: "online",
        password : "abcde",
    },
    {
        id: "001208",
        username: "arjun",
        email: "arjun@gmail.com",
        status: "away",
        password : "abcde",
    },
    {
        id: "001209",
        username: "laxman",
        email: "laxman@gmail.com",
        status: "online",
        password : "abcde",
    },
];

export const connections = [
    {
        id: "conn_1",
        user1_id: "001200", // ram
        user2_id: "001201", // shyam
        status: "pending",
        created_at: "2024-06-01T10:00:00Z"
    },
    {
        id: "conn_2",
        user1_id: "001200", // ram
        user2_id: "001202", // hari
        status: "pending",
        created_at: "2024-06-02T11:00:00Z"
    },
    {
        id: "conn_3",
        user1_id: "001203", // sita
        user2_id: "001205", // mohan
        status: "accepted",
        created_at: "2024-06-03T12:00:00Z"
    },
    {
        id: "conn_4",
        user1_id: "001207", // krishna
        user2_id: "001209", // laxman
        status: "accepted",
        created_at: "2024-06-04T13:00:00Z"
    },
    {
        id: "conn_5",
        user1_id: "001204", // geeta
        user2_id: "001206", // radha
        status: "pending",
        created_at: "2024-06-05T14:00:00Z"
    }
];

