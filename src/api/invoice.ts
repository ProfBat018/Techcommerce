// pages/api/invoice.ts
import { NextApiRequest, NextApiResponse } from 'next';
import puppeteer from 'puppeteer';
import { verify } from 'jsonwebtoken';

// Interfaces for type safety
interface Product {
  name: string;
  description: string;
  price: number;
}

interface DeliveryInfo {
  address: string;
}

interface OrderPayload {
  orderNumber: string;
  orderDate: string;
  delivery: DeliveryInfo;
  products: Product[];
  totalPrice: number;
}

const SECRET = process.env.JWT_SECRET || 'your-secret-key';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing or invalid token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    verify(token, SECRET);
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }

  try {
    const { orderNumber, orderDate, delivery, products, totalPrice }: OrderPayload = req.body;

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    const productRows = products.map((p: Product) => `
      <tr>
        <td>${p.name}</td>
        <td>${p.description}</td>
        <td>$${p.price.toFixed(2)}</td>
        <td>1</td>
      </tr>
    `).join('');

    const htmlContent = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #024455; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
            th { background-color: #f0f0f0; }
          </style>
        </head>
        <body>
          <h1>Invoice</h1>
          <p><strong>Order Number:</strong> ${orderNumber}</p>
          <p><strong>Order Date:</strong> ${orderDate}</p>
          <p><strong>Delivery Address:</strong> ${delivery.address}</p>

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Description</th>
                <th>Price</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              ${productRows}
            </tbody>
          </table>

          <p><strong>Total Paid:</strong> $${totalPrice.toFixed(2)}</p>
        </body>
      </html>
    `;

    await page.setContent(htmlContent);
    const pdfBuffer = await page.pdf({ format: 'A4' });
    await browser.close();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${orderNumber}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to generate invoice' });
  }
}
