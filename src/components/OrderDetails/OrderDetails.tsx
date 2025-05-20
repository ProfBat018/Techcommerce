import React from 'react';
import Image from 'next/image';
import styles from './OrderDetails.module.css';
import DeliveryTracker from '../DeliveryTracker/DeliveryTracker'; // путь может быть другим

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  progress: number;
}

interface DeliveryStep {
  title: string;
  description: string;
  completed: boolean;
}

interface DeliveryInfo {
  address: string;
  method: string;
  expectedDate: string;
  steps: DeliveryStep[];
}

interface OrderDetailsProps {
  orderNumber: string;
  orderDate: string;
  totalPrice: number;
  products: Product[];
  delivery: DeliveryInfo;
}



const OrderDetails: React.FC<OrderDetailsProps> = ({
  orderNumber,
  orderDate,
  products = [],
  totalPrice,
  delivery,
}) => {

  // const handleDownload = async () => {
  //   const token = localStorage.getItem('jwt'); // или из Redux/Auth контекста
  
  //   if (!token) {
  //     alert('Authentication token missing');
  //     return;
  //   }
  
  //   const response = await fetch('/api/invoice', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //       Authorization: `Bearer ${token}`, // ⬅️ JWT здесь
  //     },
  //     body: JSON.stringify({
  //       orderNumber: '12345',
  //       orderDate: '2025-04-20',
  //       delivery: { address: 'Baku, AZ 1000' },
  //       products: [
  //         { name: 'Wireless Headphones', description: 'Noise canceling', price: 99.99 },
  //         { name: 'Smartwatch', description: 'Fitness tracking', price: 149.99 },
  //       ],
  //       totalPrice: 249.98,
  //     }),
  //   });
  
  //   if (!response.ok) {
  //     alert('Failed to download invoice');
  //     return;
  //   }
  
  //   const blob = await response.blob();
  //   const url = window.URL.createObjectURL(blob);
  //   const link = document.createElement('a');
  //   link.href = url;
  //   link.download = 'invoice.pdf';
  //   link.click();
  // };
     // для скачивания пдф, после подключения бэка
  

  
  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardheader}>
          <h2>Thank you for your order!</h2>
          <p>Order placed on <strong>{orderDate}</strong></p>
        </div>

        <div className={styles.cardbody}>
          {/* Order Info */}
          <div className={styles.orderinfo}>
            <h4 className={styles.sectionTitle}>Order Summary</h4>
            <p><strong>Order Number:</strong> {orderNumber}</p>
          </div>

          {/* Delivery Details */}
          <div className={styles.deliveryinfo}>
            <h4 className={styles.sectionTitle}>Delivery Details</h4>
            <p><strong>Address:</strong> {delivery.address}</p>
            <p><strong>Method:</strong> {delivery.method}</p>
            <p><strong>Expected Date:</strong> {delivery.expectedDate}</p>
          </div>

     
          <div className={styles.orderhistoryContainer}>
            {products.map((product) => (
              <div key={product.id} className={styles.orderitem}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={100}
                  height={100}
                  className={styles.productImage}
                />
                <div className={styles.orderitemdetails}>
                  <p className={styles.productName}>{product.name}</p>
                  <p className={styles.productDesc}>{product.description}</p>
                  <p className={styles.productQty}>Qty: 1</p>
                </div>
                <div className={styles.orderitemprice}>
                  ${product.price.toFixed(2)}
                </div>
                <DeliveryTracker steps={delivery.steps} />
              </div>
            ))}
          </div>

          <div className={styles.ordersummary}>
            <h4 className={styles.sectionTitle}>Payment Info</h4>
            <p><strong>Subtotal:</strong> ${totalPrice}</p>
            <p><strong>Discount:</strong> -$19.00</p>
            <p><strong>GST (18%):</strong> $123.00</p>
            <p><strong>Delivery Charges:</strong> Free</p>
            <hr />
            <p className={styles.total}><strong>Total Paid:</strong> ${totalPrice}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderDetails;
