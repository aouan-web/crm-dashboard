import api from './api'
import { customers } from '../data/customers'

// These functions are written against the future Spring Boot REST API.
// For now they gracefully fall back to local mock data so the app works standalone.

export async function getCustomers() {
  try {
    const { data } = await api.get('/customers')
    return data
  } catch (e) {
    return customers
  }
}

export async function getCustomerById(id) {
  try {
    const { data } = await api.get(`/customers/${id}`)
    return data
  } catch (e) {
    return customers.find((c) => String(c.id) === String(id))
  }
}
