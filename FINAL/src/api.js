import axios from 'axios'

const BASE = 'http://localhost:3001'

export const fetchTodos = async () => {
  const response = await axios.get(`${BASE}/todos`)
  return response.data
}

export const createTodo = async ({title, category, price = ''}) => {
  const response = await axios.post(`${BASE}/todos`, {
    title,
    category,
    price,
    rating: 0,
    note: '',
    done: false,
    visitedAt: null,
  })
  return response.data
}

export const deleteTodo = async (id) => {
  await axios.delete(`${BASE}/todos/${id}`)
}

export const updateTodo = async (todo) => {
  const response = await axios.put(`${BASE}/todos/${todo.id}`, todo)
  return response.data
}

export const patchTodo = async (id, changes) => {
  const response = await axios.patch(`${BASE}/todos/${id}`, changes)
  return response.data
}
