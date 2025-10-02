import React from 'react';
import styles from './ProgressBar.module.css';

type ProgressBarProps = {
    progress: number; // 0 to 100
};

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    let progressClass = styles.low;

    if (progress >= 100) {
        progressClass = styles.complete;
    } else if (progress >= 90) {
        progressClass = styles.high;
    } else if (progress >= 75) {
        progressClass = styles.higher;
    } else if (progress >= 50) {
        progressClass = styles.mid;
    }

    return (
        <div className={styles.container}>
        <div
            className={`${styles.bar} ${progressClass}`}
            style={{ width: `${progress}%` }}
        />
        </div>
    );
};

export default ProgressBar;
