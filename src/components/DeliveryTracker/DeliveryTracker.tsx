import React from 'react';
import styles from './DeliveryTracker.module.css';

interface DeliveryStep {
  title: string;
  description: string;
  completed: boolean;
}

interface Props {
  steps: DeliveryStep[];
}

const icons = ['🛒', '📦', '🚚', '📬', '✅'];

const DeliveryTracker: React.FC<Props> = ({ steps }) => {

  const currentStepIndex = steps.findIndex(step => !step.completed);
  const completedCount = steps.filter(s => s.completed).length;
const progressPercent =
  steps.length > 1
    ? Math.min(((completedCount - 1) / (steps.length - 1)) * 100, 100)
    : 0;


  return (
    <div className={styles.horizontalContainer}>
      <div className={styles.progressLine}></div>
      <div className={styles.progressFill} style={{ width: `${progressPercent}%` }}></div>
      {steps.map((step, index) => {
        const isCurrent = index === currentStepIndex;
        return (
          <div
            key={index}
            className={`${styles.step} ${step.completed ? styles.completed : ''} ${isCurrent ? styles.current : ''}`}
            title={step.description}
          >
            <div className={styles.iconCircle}>{icons[index] || '✓'}</div>
            <div className={styles.title}>{step.title}</div>
          </div>
        );
      })}
    </div>
  );
};

export default DeliveryTracker;
