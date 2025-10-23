// Mock database for development without PostgreSQL
// This is a temporary solution - replace with real PostgreSQL in production

interface MockDB {
  users: any[];
  shipments: any[];
  payments: any[];
}

const db: MockDB = {
  users: [],
  shipments: [],
  payments: [],
};

let userIdCounter = 1;
let shipmentIdCounter = 1;
let paymentIdCounter = 1;

export const mockQuery = async (text: string, params?: any[]) => {
  console.log('[Mock DB] Query:', text.substring(0, 50) + '...');

  // Mock INSERT INTO users
  if (text.includes('INSERT INTO users')) {
    const user = {
      id: userIdCounter++,
      email: params![0],
      password: params![1],
      first_name: params![2],
      last_name: params![3],
      phone: params![4],
      company: params![5],
      created_at: new Date(),
      updated_at: new Date(),
    };
    db.users.push(user);
    return { rows: [user], rowCount: 1 };
  }

  // Mock SELECT FROM users WHERE email
  if (text.includes('SELECT') && text.includes('users') && text.includes('email')) {
    const email = params![0];
    const user = db.users.find((u) => u.email === email);
    return { rows: user ? [user] : [], rowCount: user ? 1 : 0 };
  }

  // Mock SELECT FROM users WHERE id
  if (text.includes('SELECT') && text.includes('users') && text.includes('id')) {
    const id = params![0];
    const user = db.users.find((u) => u.id === id);
    return { rows: user ? [user] : [], rowCount: user ? 1 : 0 };
  }

  // Mock INSERT INTO shipments
  if (text.includes('INSERT INTO shipments')) {
    const shipment = {
      id: shipmentIdCounter++,
      user_id: params![0],
      tracking_number: `WP${shipmentIdCounter.toString().padStart(12, '0')}`,
      courier_id: params![1],
      courier_name: params![2],
      service_name: params![3],
      sender: params![4],
      recipient: params![5],
      package: params![6],
      base_price: params![7],
      margin: params![8],
      final_price: params![9],
      status: params![10],
      payment_status: params![11],
      label_url: null,
      created_at: new Date(),
      updated_at: new Date(),
    };
    db.shipments.push(shipment);
    return { rows: [shipment], rowCount: 1 };
  }

  // Mock SELECT FROM shipments WHERE user_id
  if (text.includes('SELECT') && text.includes('shipments') && text.includes('user_id')) {
    const userId = params![0];
    const shipments = db.shipments.filter((s) => s.user_id === userId);
    return { rows: shipments, rowCount: shipments.length };
  }

  // Mock SELECT FROM shipments WHERE tracking_number
  if (text.includes('SELECT') && text.includes('shipments') && text.includes('tracking_number')) {
    const trackingNumber = params![0];
    const shipment = db.shipments.find((s) => s.tracking_number === trackingNumber);
    return { rows: shipment ? [shipment] : [], rowCount: shipment ? 1 : 0 };
  }

  // Mock UPDATE shipments
  if (text.includes('UPDATE shipments')) {
    // Simple mock - just return success
    return { rows: [], rowCount: 1 };
  }

  // Mock SELECT stats
  if (text.includes('COUNT(*)') && text.includes('shipments')) {
    return {
      rows: [
        {
          total_shipments: db.shipments.length,
          delivered_shipments: 0,
          total_spent: 0,
        },
      ],
      rowCount: 1,
    };
  }

  // Default: return empty
  return { rows: [], rowCount: 0 };
};

export const getClient = async () => {
  return {
    query: mockQuery,
    release: () => {},
  };
};

export default { query: mockQuery, getClient };
