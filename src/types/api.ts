/**
 * API Types
 * Type definitions for API responses
 */

// User types
export interface User {
  id: number
  name: string
  username: string
  email: string
  address: Address
  phone: string
  website: string
  company: Company
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: Geo
}

export interface Geo {
  lat: string
  lng: string
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}

// Post types
export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface CreatePostDto {
  title: string
  body: string
  userId: number
}

export interface UpdatePostDto {
  title?: string
  body?: string
  userId?: number
}

// Comment types
export interface Comment {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

// Todo types
export interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

// Album types
export interface Album {
  userId: number
  id: number
  title: string
}

// Photo types
export interface Photo {
  albumId: number
  id: number
  title: string
  url: string
  thumbnailUrl: string
}
