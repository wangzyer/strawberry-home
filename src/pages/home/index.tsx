import styles from './index.less';
import React, { useEffect, useRef, useState } from 'react';
import { calcTime } from '@/util/fn';
import { HeartFilled } from '@ant-design/icons';
import ImportTimeLine from '@/component/ImportTimeLine';
import { Col, Row } from 'antd';
import { LOCAL_START_TIME_FLAG, START_TIME } from '@/const';
import { useModel } from 'umi';

export default function () {
  const [startTiming, setStartTiming] = useState(START_TIME);
  const { update } = useModel('eventRecordModel');
  const [isAgree, setIsAgree] = useState({
    right: false,
    left: false,
  });
  const timer = useRef<{
    calcTimer: undefined | NodeJS.Timeout;
  }>({
    calcTimer: undefined,
  });
  const [currentTiming, setCurrentTiming] = useState([0, 0, 0, 0, 0]);

  useEffect(() => {
    if (!startTiming) return;
    clearTimeout(timer.current.calcTimer);
    timer.current.calcTimer = setTimeout(() => {
      setCurrentTiming(calcTime(startTiming, Date.now()).timeArray);
    }, 100);
  }, [currentTiming, startTiming]);

  const agree = (position: 'right' | 'left') => {
    const _isAgree = { ...isAgree };
    _isAgree[position] = true;

    if (_isAgree.right && _isAgree.left) {
      const start = Date.now();
      localStorage.setItem(LOCAL_START_TIME_FLAG, String(start));
      setStartTiming(start);
      setCurrentTiming(calcTime(start, Date.now()).timeArray);
      update();
    }

    setIsAgree(_isAgree);
  };

  return (
    <div className={styles['home']}>
      <div>
        <img
          src="https://img.alicdn.com/imgextra/i1/O1CN01Z0UB9L1eiXQaLD6Dx_!!6000000003905-2-tps-600-600.png"
          style={{
            width: 150,
            height: 150,
          }}
        />
      </div>
      <Row>
        <Col span={24}>
          {!!startTiming && (
            <div className={styles['time-show']}>
              <div>{currentTiming[0]}天</div>
              <div>{currentTiming[1]}小时</div>
              <div>{currentTiming[2]}分钟</div>
              <div>{currentTiming[3]}秒</div>
              <div>{currentTiming[4].toString().slice(0, 1)}</div>
              <HeartFilled
                style={{
                  color: 'red',
                  fontSize: 30,
                }}
              />
            </div>
          )}
          {!!startTiming && (
            <div
              style={{
                textAlign: 'center',
              }}
            >
              <HeartFilled
                className={styles['heart-animation']}
                style={{
                  fontSize: 80,
                  color: 'red',
                }}
              />
            </div>
          )}
          {!startTiming && (
            <div className={styles['operator-btn']}>
              <HeartFilled
                onClick={() => {
                  agree('left');
                }}
                style={{
                  marginRight: 100,
                  fontSize: 80,
                  color: isAgree.left ? 'red' : 'black',
                }}
              />

              <HeartFilled
                onClick={() => {
                  agree('right');
                }}
                style={{
                  fontSize: 80,
                  color: isAgree.right ? 'red' : 'black',
                }}
              />
            </div>
          )}
        </Col>
        <Col
          style={{
            position: 'fixed',
            right: 0,
            top: 100,
            width: 350,
          }}
        >
          <ImportTimeLine />
        </Col>
      </Row>
    </div>
  );
}
