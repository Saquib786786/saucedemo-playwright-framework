import { test, expect } from '@playwright/test';

const API_URL = 'https://restful-booker.herokuapp.com';

test.describe('API tests', { tag: '@regression' }, () => {
  test('GET /booking returns a list of booking ids', async ({ request }) => {
    const response = await request.get(`${API_URL}/booking`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('bookingid');
  });

  test('POST /booking creates a booking and returns its details', async ({ request }) => {
    const payload = {
      firstname: 'Saquib',
      lastname: 'Aarif',
      totalprice: 500,
      depositpaid: true,
      bookingdates: { checkin: '2027-01-01', checkout: '2027-01-05' },
      additionalneeds: 'Breakfast',
    };

    const response = await request.post(`${API_URL}/booking`, {
      data: payload,
      headers: { Accept: 'application/json' },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('bookingid');
    expect(body.booking.firstname).toBe('Saquib');
    expect(body.booking.totalprice).toBe(500);
  });
});