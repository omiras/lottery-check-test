import { it, expect } from 'vitest'

const API_URL = 'http://localhost:4000/api/lottery'; // en nuestro proyecto tenemos variables de entorno, usarlas

// it para declarar un test nuevo
it('should return 400 if no number is provided', async () => {

    // fetch habitual 
    const res = await fetch(API_URL);
    const data = await res.json();

    // asserciones que hacemos con la biblioteca de testing (Vitest usa la misma sintaxis que JEST)
    expect(res.status).toBe(400);
    expect(data.error).toBeDefined();
});

it('should return winner: false for non-winning number', async () => {
    const res = await fetch(`${API_URL}?number=11111`);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.winner).toBe(false);
});

it('should return prize info for winning number', async () => {
    const res = await fetch(`${API_URL}?number=12345`);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.winner).toBe(true);
    expect(data.prize.amount).toBe(100000);
});