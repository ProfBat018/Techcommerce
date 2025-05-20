// pages/orders.tsx
import React, { useEffect, useState } from 'react';
import OrderDetails from '@/components/OrderDetails/OrderDetails';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setOrder, updateDeliveryStep } from '@/store/orderSlice';

const Orders: React.FC = () => {
  const dispatch = useAppDispatch();
  const order = useAppSelector((state) => state.order);
  const [currentStep, setCurrentStep] = useState(0)
  

  useEffect(() => {
    // Имитация получения данных
    dispatch(setOrder({
      orderNumber: '12345',
      orderDate: '2025-03-15',
      totalPrice: 899.99,
      products: [
        {
          id: '1',
          name: 'Wireless Headphones',
          description: 'High-quality sound, noise-canceling wireless headphones.',
          price: 99.99,
          image: '/images/pstzjnoxelm0rlqruxukz6hcuixfkji3.png',
          progress: 50,
        },
        {
          id: '2',
          name: 'Smartwatch',
          description: 'Track your fitness and stay connected on the go.',
          price: 149.99,
          image: '/images/se44-midnight.jpg',
          progress: 75,
        },
      ],
      delivery: {
        address: '123 Main St, Baku, Azerbaijan',
        method: 'Express Delivery',
        expectedDate: '2025-03-20',
        steps: [
          { title: 'Order Placed', description: 'We received your order.', completed: true },
          { title: 'Processing', description: 'Packing and preparing your items.', completed: true },
          { title: 'Shipped', description: 'Your order is on the way.', completed: false },
          { title: 'Out for Delivery', description: 'Courier is delivering your order.', completed: false },
          { title: 'Delivered', description: 'Order delivered to your address.', completed: false }
        ]
      }
    }));
    
  }, [dispatch]);
  

  useEffect(() => {
    const interval = setInterval(() => {
      const nextStepIndex = currentStep + 1;
      if (
        order.delivery &&
        order.delivery.steps &&
        nextStepIndex < order.delivery.steps.length
      ) {
        dispatch(updateDeliveryStep({ stepIndex: nextStepIndex, completed: true }));
        setCurrentStep(nextStepIndex);
      } else {
        clearInterval(interval); // всё завершено
      }
    }, 10000); // каждые 10 сек

    return () => clearInterval(interval);
  }, [currentStep, order.delivery.steps.length, dispatch, order.delivery]);



  return (
    <div>
      <OrderDetails
        orderNumber={order.orderNumber}
        orderDate={order.orderDate}
        totalPrice={order.totalPrice}
        products={order.products}
        delivery={order.delivery}
      />
    </div>
  );
};

export default Orders;
