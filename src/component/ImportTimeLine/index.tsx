import React, { useState } from 'react';
import { Timeline } from 'antd';
import { useModel } from 'umi';
import { HeartFilled } from '@ant-design/icons';

function ImportTimeLine() {
  const { timeList } = useModel('eventRecordModel');
  return (
    <div>
      <Timeline mode={'left'}>
        {timeList.map((timeLine) => {
          return (
            <Timeline.Item label={timeLine.time}>
              {timeLine.label}
            </Timeline.Item>
          );
        })}
      </Timeline>
    </div>
  );
}

export default ImportTimeLine;
