const { test, after, beforeEach } = require('node:test')
const Note = require('../models/note')
const app = require('../app')
const mongoose = require('mongoose')
const supertest = require('supertest')
const assert = require('node:assert')
const logger = require('../utils/logger')

const api = supertest(app)

const initialNotes = [
  {
    content: 'how are you',
    importance: true,
  },
  {
    content: 'backend is piece of cake',
    importance: true,
  },
]

beforeEach(async () => {
  await Note.deleteMany({})
  let noteObject = new Note(initialNotes[0])
  await noteObject.save()
  noteObject = new Note(initialNotes[1])
  await noteObject.save()
})

test('notes are returned as json', async () => {
  const response = await api
    .get('/api/notes')
    .expect(200)
    .expect('Content-Type', /application\/json/)
  logger.info(response.body)
  logger.info(response.body.length)
})

test('all notes are returned ', async () => {
  const response = await api.get('/api/notes')

  assert.strictEqual(response.body.length, initialNotes.length)
})

test('a specific note is within the returned note ', async () => {
  const response = await api.get('/api/notes')

  const content = response.body.map((e) => e.content)
  assert(content.includes('HTML is easy'))
})

test('a vaild note can be created' , async () => {
  const newNote = {
    content : 'await simplifies making async calls ' , 
    importance : true 
  }
  
}        )


after(async () => {
  await mongoose.connection.close()
})




























































