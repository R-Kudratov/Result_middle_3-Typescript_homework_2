const COMMENTS_URL: string = 'https://jsonplaceholder.typicode.com/comments'

interface Post {
    postId: number
    id: number
    name: string
    email: string
    body: string
}

const getData = (url: string): Promise<Post[]> => {
    return fetch(url).then((response: Response) => response.json())
}

getData(COMMENTS_URL).then((data: Post[]) => {
    data.forEach((elem) => console.log(`ID: ${elem.id}, Email: ${elem.email}`))
})
