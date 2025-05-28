import React from 'react';
import Image from 'next/image';
import styles from './OrderDetails.module.css';
import DeliveryTracker from '../DeliveryTracker/DeliveryTracker';
import { useTranslation } from 'react-i18next';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  quantity?: number;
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
  discount: number;
  tax: number;
  deliveryFee: number;
  products: Product[];
  delivery: DeliveryInfo;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({
  orderNumber,
  orderDate,
  totalPrice,
  discount,
  tax,
  deliveryFee,
  products = [],
  delivery,
}) => {
  const { t, i18n } = useTranslation();

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(i18n.language, {
      style: 'currency',
      currency: 'USD',
    }).format(value);

  const finalTotal = totalPrice - discount + tax + deliveryFee;

  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardheader}>
          <h2>{t('order.thankYou')}</h2>
          <p>
            {t('order.placedOn')} <strong>{orderDate}</strong>
          </p>
        </div>

        <div className={styles.cardbody}>
          <div className={styles.orderinfo}>
            <h4 className={styles.sectionTitle}>{t('order.orderSummary')}</h4>
            <p>
              <strong>{t('order.orderNumber')}:</strong> {orderNumber}
            </p>
          </div>

          <div className={styles.deliveryinfo}>
            <h4 className={styles.sectionTitle}>{t('order.deliveryDetails')}</h4>
            <p>
              <strong>{t('order.address')}:</strong> {delivery.address}
            </p>
            <p>
              <strong>{t('order.method')}:</strong> {delivery.method}
            </p>
            <p>
              <strong>{t('order.expectedDate')}:</strong> {delivery.expectedDate}
            </p>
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
                  <p className={styles.productQty}>
                    {t('order.qty')}: {product.quantity ?? 1}
                  </p>
                </div>
                <div className={styles.orderitemprice}>
                  {formatCurrency(product.price)}
                </div>
                <DeliveryTracker steps={delivery.steps} />
              </div>
            ))}
          </div>

          <div className={styles.ordersummary}>
            <h4 className={styles.sectionTitle}>{t('order.paymentInfo')}</h4>
            <p>
              <strong>{t('order.subtotal')}:</strong> {formatCurrency(totalPrice)}
            </p>
            <p>
              <strong>{t('order.discount')}:</strong> -{formatCurrency(discount)}
            </p>
            <p>
              <strong>{t('order.tax')}:</strong> {formatCurrency(tax)}
            </p>
            <p>
              <strong>{t('order.deliveryCharges')}:</strong>{' '}
              {deliveryFee === 0 ? t('order.free') : formatCurrency(deliveryFee)}
            </p>
            <hr />
            <p className={styles.total}>
              <strong>{t('order.totalPaid')}:</strong> {formatCurrency(finalTotal)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderDetails;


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
