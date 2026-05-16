/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Booking {
  id: string;
  passenger: {
    name: string;
    id: string;
    avatar?: string;
  };
  route: string;
  departure: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled' | 'Boarded' | 'Waiting' | 'Flagged';
  amount: string;
  seat: string;
}

export interface Route {
  id: string;
  name: string;
  duration: string;
  price: string;
  tag?: string;
  image: string;
}
