import { LOCAL_START_TIME_FLAG, START_TIME } from '@/const';
import { useEffect, useState } from 'react';

export default () => {
  const [updateFlag, setUpdateFlag] = useState(1);
  const [timeList, setTimeList] = useState([
    {
      time: '2021/10/15',
      label: '相识',
    },
    {
      time: '2021/10/23',
      label: '第一次约会',
    },
  ]);

  useEffect(() => {
    if (START_TIME) {
      setTimeList([
        ...timeList,
        {
          label: '在一起',
          time: new Date(START_TIME).toLocaleString(),
        },
      ]);
    }
  }, [updateFlag]);

  const update = () => {
    setUpdateFlag(Math.random());
  };

  return { timeList, update };
};
