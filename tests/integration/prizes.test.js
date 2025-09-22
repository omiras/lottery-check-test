// Test con Supertest

import request from 'supertest'
import app from '../../server.js'
import {it,expect} from 'vitest'

it('debe devolver ganador por número', async () => {
    // la función request de supertest
    const res = await request(app).get('/api/lottery?number=12345')

    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('winner', true)
    expect(res.body).toHaveProperty('prize')
  })