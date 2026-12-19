import http from 'k6/http';
import { check } from 'k6';

const rate = Number(__ENV.RATE || 600);

export const options = {
  scenarios: {
    work: {
      executor: 'constant-arrival-rate',
      rate,
      timeUnit: '1s',
      duration: '40s',
      preAllocatedVUs: 1000,
      maxVUs: 1500,
      gracefulStop: '10s',
    },
  },
};

export default function () {
  const response = http.post(
    `${__ENV.BASE_URL}/lab/work`,
    '{}',
    {
      headers: { 'Content-Type': 'application/json' },
      timeout: '5s',
    }
  );

  check(response, {
    'HTTP 201': (res) => res.status === 201,
  });
}
