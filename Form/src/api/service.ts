import axios from 'axios'

export interface IData {
  name: string
  email: string
  message: string
}

export const sendFeedback = async (data: IData) => {
  const result = await axios.post('https://jsonplaceholder.typicode.com/posts', data)
  return result.data
}
